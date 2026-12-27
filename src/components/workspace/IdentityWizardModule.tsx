import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  Fingerprint,
  Camera,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Video,
  VideoOff,
  Cpu,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ServiceClosedButton } from '../ui/ServiceClosedButton';

type DocMethod = 'digilocker' | 'passport' | 'driving_license';

const STEPS = [
  { id: 1, title: 'Verifiable Consent' },
  { id: 2, title: 'Government ID & OTP' },
  { id: 3, title: '3D Liveness Scan' },
  { id: 4, title: 'Attestation Summary' },
];

const LIVENESS_PROMPTS = [
  'Center face inside biometric ring',
  'Blink naturally once to confirm depth',
  'Hold steady — anti-spoof depth check',
];

export const IdentityWizardModule: React.FC = () => {
  const [step, setStep] = useState(1);

  // Step 1 Consent
  const [consentDpdp, setConsentDpdp] = useState(true);
  const [consentZeroStorage, setConsentZeroStorage] = useState(true);

  // Step 2 ID & OTP
  const [docMethod, setDocMethod] = useState<DocMethod>('digilocker');
  const [idNumber, setIdNumber] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Step 3 Webcam / Biometric Mesh
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraMode, setCameraMode] = useState<'idle' | 'live' | 'mesh'>('idle');
  const [cameraMessage, setCameraMessage] = useState<string>('');
  const [promptIndex, setPromptIndex] = useState(0);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  useEffect(() => {
    if (step !== 3) {
      stopCamera();
    }
  }, [step]);

  useEffect(() => {
    if (cameraMode === 'idle') return;
    const timer = window.setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % LIVENESS_PROMPTS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [cameraMode]);

  const handleStartWebcam = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraMode('mesh');
      setCameraMessage(
        'Camera hardware unavailable in this browser context. Biometric depth mesh preview activated.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraMode('live');
      setCameraMessage('Local camera stream active inside browser memory only.');
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 40);
    } catch {
      setCameraMode('mesh');
      setCameraMessage(
        'Camera permission declined or unavailable. Interactive 3D liveness mesh active.',
      );
    }
  };

  const handleIdInputChange = (val: string) => {
    if (docMethod === 'digilocker') {
      const digitsOnly = val.replace(/\D/g, '').slice(0, 12);
      const grouped = digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
      setIdNumber(grouped);
    } else {
      setIdNumber(val.toUpperCase().slice(0, 16));
    }
  };

  const handleOtpChange = (idx: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);
    if (digit && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const otpComplete = otpDigits.every((d) => d.length === 1);
  const idValid =
    docMethod === 'digilocker'
      ? idNumber.replace(/\s/g, '').length >= 8
      : idNumber.trim().length >= 6;

  return (
    <div className="space-y-6">
      {/* Stepper Header */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-subtle">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Identity Anchor Verification
            </h2>
            <p className="text-sm text-[#475569]">
              Zero-storage government credential + 3D active liveness protocol.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-[#059669]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Step {step} of 4</span>
          </span>
        </div>

        <ol className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {STEPS.map((item) => {
            const isCurrent = step === item.id;
            const isDone = step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setStep(item.id)}
                  className={`flex min-h-[52px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors ${
                    isCurrent
                      ? 'border-[#1D4ED8] bg-blue-50/70 text-[#0F172A]'
                      : isDone
                      ? 'border-emerald-200 bg-emerald-50/50 text-[#059669]'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-slate-100/70'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                      isCurrent
                        ? 'bg-[#1D4ED8] text-white'
                        : isDone
                        ? 'bg-[#059669] text-white'
                        : 'bg-slate-200 text-[#475569]'
                    }`}
                  >
                    {isDone ? '✓' : item.id}
                  </span>
                  <span className="text-xs font-semibold leading-tight">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step Content */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-card">
        {step === 1 && (
          <div className="space-y-6">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#059669] mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">
                    Zero-Storage Architecture Guarantee
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    Raw identity payloads (Aadhaar XML, Passport MRZ, Driving License metadata, and facial liveness frames) are processed strictly in volatile enclave memory and immediately purged. Only a signed boolean attestation hash persists.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-slate-300">
                <input
                  type="checkbox"
                  checked={consentDpdp}
                  onChange={(e) => setConsentDpdp(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span className="text-sm text-[#0F172A]">
                  <strong className="font-semibold">Explicit DPDP Act Consent:</strong> I authorize SLink to verify my selected government credential exclusively for issuing a cryptographic identity attestation.
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-slate-300">
                <input
                  type="checkbox"
                  checked={consentZeroStorage}
                  onChange={(e) => setConsentZeroStorage(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span className="text-sm text-[#0F172A]">
                  <strong className="font-semibold">Volatile Memory Purge Acknowledgment:</strong> I understand raw document files and biometric imagery are never archived on disk and cannot be retrieved later.
                </span>
              </label>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={!consentDpdp || !consentZeroStorage}
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#111C30] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Continue to Government ID</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Select Verification Document
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'digilocker' as const, label: 'DigiLocker / National ID OTP Flow' },
                  { id: 'passport' as const, label: 'Passport' },
                  { id: 'driving_license' as const, label: 'Driving License' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setDocMethod(tab.id);
                      setIdNumber('');
                    }}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors ${
                      docMethod === tab.id
                        ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gov-id-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  {docMethod === 'digilocker'
                    ? 'Masked 12-Digit National ID'
                    : docMethod === 'passport'
                    ? 'Passport File / Number'
                    : 'Driving License Number'}
                </label>
                <input
                  id="gov-id-input"
                  type="text"
                  value={idNumber}
                  onChange={(e) => handleIdInputChange(e.target.value)}
                  placeholder={
                    docMethod === 'digilocker'
                      ? 'XXXX XXXX XXXX'
                      : docMethod === 'passport'
                      ? 'ZXXXXXXX'
                      : 'KA01 XXXXXXXXXXX'
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm tracking-wider text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="otp-mobile-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  ID-Linked Mobile Number
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="otp-mobile-input"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.slice(0, 14))}
                    placeholder="+91 98XXX XXXXX"
                    className="min-h-[44px] flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpRequested(true)}
                    className="min-h-[44px] shrink-0 rounded-xl border border-[#1D4ED8] bg-blue-50 px-3.5 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-100/70"
                  >
                    {otpRequested ? 'Resend OTP' : 'Stage OTP'}
                  </button>
                </div>
              </div>
            </div>

            {/* 6-box OTP Entry */}
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F172A]">
                  6-Digit Mobile Verification Code
                </span>
                <span className="font-mono text-[11px] text-[#475569]">
                  {otpRequested
                    ? 'OTP input unlocked locally'
                    : 'Click Stage OTP or enter 6 digits'}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      otpRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    aria-label={`OTP digit ${index + 1}`}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="h-12 w-11 sm:w-12 rounded-xl border border-[#E2E8F0] bg-white text-center font-mono text-base font-bold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                ))}
                {otpComplete && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>6-digit code staged</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#475569] hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#111C30]"
              >
                <span>Continue to 3D Liveness</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Active 3D Liveness &amp; Face Match Frame
                </h3>
                <p className="text-xs text-[#475569]">
                  Preview local camera framing or inspect the encrypted biometric depth mesh.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cameraMode === 'live' ? (
                  <button
                    type="button"
                    onClick={() => {
                      stopCamera();
                      setCameraMode('idle');
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <VideoOff className="h-4 w-4" aria-hidden="true" />
                    <span>Stop Camera</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartWebcam}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>Enable Camera Preview</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    stopCamera();
                    setCameraMode('mesh');
                    setCameraMessage('3D biometric depth contour preview running locally.');
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                >
                  <Video className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>Biometric Mesh View</span>
                </button>
              </div>
            </div>

            {/* Scanner Viewport */}
            <div className="relative mx-auto flex h-[310px] sm:h-[340px] max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]">
              {cameraMode === 'live' && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover scale-x-[-1]"
                />
              )}

              {cameraMode === 'mesh' && (
                <svg
                  viewBox="0 0 240 240"
                  className="h-60 w-60 opacity-85"
                  fill="none"
                  aria-label="3D Biometric Liveness Mesh"
                >
                  <ellipse cx="120" cy="116" rx="58" ry="76" stroke="#10B981" strokeWidth="1.2" strokeDasharray="4 4" />
                  <path d="M84 96 Q120 78 156 96" stroke="#60A5FA" strokeWidth="1.2" />
                  <path d="M74 116 H166" stroke="#10B981" strokeWidth="0.9" strokeOpacity="0.6" />
                  <path d="M86 146 Q120 162 154 146" stroke="#60A5FA" strokeWidth="1.2" />
                  <circle cx="98" cy="106" r="3" fill="#10B981" />
                  <circle cx="142" cy="106" r="3" fill="#10B981" />
                  <circle cx="120" cy="126" r="2.5" fill="#60A5FA" />
                </svg>
              )}

              {cameraMode === 'idle' && (
                <div className="text-center px-6 space-y-2">
                  <Fingerprint className="mx-auto h-10 w-10 text-[#10B981]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">
                    Biometric Liveness Scanner Ready
                  </p>
                  <p className="text-xs text-slate-400">
                    Click Enable Camera Preview or Biometric Mesh View above to inspect framing.
                  </p>
                </div>
              )}

              {/* Animated Oval Liveness Ring Overlay */}
              <motion.div
                animate={{ scale: [1, 1.025, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute h-56 w-44 rounded-full border-2 border-[#10B981] shadow-[0_0_25px_rgba(16,185,129,0.28)]"
              />

              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#0B1220]/90 px-4 py-1.5 backdrop-blur">
                <span className="font-mono text-xs font-medium text-emerald-300 whitespace-nowrap">
                  {LIVENESS_PROMPTS[promptIndex]}
                </span>
              </div>
            </div>

            {cameraMessage && (
              <p className="text-center font-mono text-xs text-[#475569]">{cameraMessage}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#475569] hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#111C30]"
              >
                <span>Review Summary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Local Verification Summary
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Review staged client-side checks prior to cryptographic attestation submission.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/45 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#059669]">
                  01 · Consent Ledger
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {consentDpdp && consentZeroStorage ? 'Consent Recorded' : 'Pending Consent'}
                </p>
                <p className="mt-1 text-xs text-[#475569]">DPDP Act &amp; Zero-Storage confirmed</p>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8]">
                  02 · Credential Format
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {idValid ? 'Format Validated' : 'Ready for Entry'}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Method: {docMethod === 'digilocker' ? 'DigiLocker OTP' : docMethod === 'passport' ? 'Passport' : 'Driving License'}
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#059669]">
                  03 · Liveness Frame
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {cameraMode === 'live'
                    ? 'Webcam Framing Active'
                    : cameraMode === 'mesh'
                    ? 'Biometric Mesh Ready'
                    : 'Scanner Initialized'}
                </p>
                <p className="mt-1 text-xs text-[#475569]">Anti-spoof oval protocol staged</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#475569] hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Liveness</span>
              </button>

              <ServiceClosedButton
                size="lg"
                caption="Identity attestation issuance is currently offline."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
