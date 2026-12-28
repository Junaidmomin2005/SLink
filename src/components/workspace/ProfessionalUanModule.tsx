import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Building2,
  FileText,
  Mail,
  Upload,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { ServiceClosedButton } from '../ui/ServiceClosedButton';

const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'yahoo.co.in',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'icloud.com',
  'rediffmail.com',
]);

export const ProfessionalUanModule: React.FC = () => {
  const [subTab, setSubTab] = useState<'accounts' | 'uan'>('accounts');

  // Tab 1: Professional Accounts
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [githubHandle, setGithubHandle] = useState('');
  const [resumeFile, setResumeFile] = useState<{ name: string; sizeKb: number } | null>(
    null,
  );
  const [isDragging, setIsDragging] = useState(false);

  // Tab 2: UAN / EPFO
  const [uanNumber, setUanNumber] = useState('');
  const [employerName, setEmployerName] = useState('Razorpay Software Pvt. Ltd.');
  const [roleTitle, setRoleTitle] = useState('Staff Systems Engineer');
  const [tenureLabel, setTenureLabel] = useState('Mar 2023 — Present');
  const [epfoConsent, setEpfoConsent] = useState(true);

  const emailDomainAnalysis = useMemo(() => {
    const trimmed = workEmail.trim().toLowerCase();
    const atIndex = trimmed.indexOf('@');
    if (atIndex === -1 || atIndex === trimmed.length - 1) return null;
    const domain = trimmed.slice(atIndex + 1);
    if (!domain.includes('.')) return null;
    const isFree = FREE_EMAIL_DOMAINS.has(domain);
    return { domain, isFree };
  }, [workEmail]);

  const handleFileSelection = (file: File | undefined) => {
    if (!file) return;
    setResumeFile({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  };

  const handleUanChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 12);
    const spaced = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setUanNumber(spaced);
  };

  return (
    <div className="space-y-6">
      {/* Sub-tab Switcher */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 shadow-subtle">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            Professional &amp; UAN Employment Anchor
          </h2>
          <p className="text-sm text-[#475569]">
            Connect corporate work domains, developer handles, and EPFO-backed UAN service history.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1 self-start">
          <button
            type="button"
            onClick={() => setSubTab('accounts')}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              subTab === 'accounts'
                ? 'bg-[#0B1220] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Professional Accounts
          </button>
          <button
            type="button"
            onClick={() => setSubTab('uan')}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              subTab === 'uan'
                ? 'bg-[#0B1220] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            UAN / EPFO Verification
          </button>
        </div>
      </div>

      {subTab === 'accounts' ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-card space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="linkedin-url"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                LinkedIn Profile URL
              </label>
              <input
                id="linkedin-url"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/name_surname"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="github-handle-pro"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                GitHub Handle
              </label>
              <input
                id="github-handle-pro"
                type="text"
                value={githubHandle}
                onChange={(e) => setGithubHandle(e.target.value)}
                placeholder="name_surname"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>

          {/* Corporate Email Domain Detector */}
          <div>
            <label
              htmlFor="work-email-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
            >
              Corporate Work Email (Domain Detection)
            </label>
            <div className="mt-1.5 relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="work-email-input"
                type="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="name@company.in"
                className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            {emailDomainAnalysis && (
              <div
                className={`mt-2.5 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  emailDomainAnalysis.isFree
                    ? 'border-amber-200 bg-amber-50 text-amber-800'
                    : 'border-emerald-200 bg-emerald-50 text-[#059669]'
                }`}
              >
                {emailDomainAnalysis.isFree ? (
                  <>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Free webmail domain detected (<strong>{emailDomainAnalysis.domain}</strong>). Corporate MX verification requires an organization domain.
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Corporate domain detected (<strong>{emailDomainAnalysis.domain}</strong>) — eligible for DKIM/MX employment attestation.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Drag & Drop Resume PDF Selector */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Resume PDF Cross-Check (Local Inspection Only)
            </span>
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileSelection(e.dataTransfer.files?.[0]);
              }}
              className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
                isDragging
                  ? 'border-[#1D4ED8] bg-blue-50/50'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-slate-300'
              }`}
            >
              <input
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                onChange={(e) => handleFileSelection(e.target.files?.[0])}
              />
              {resumeFile ? (
                <div className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-[#059669]" aria-hidden="true" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-[#0F172A]">{resumeFile.name}</p>
                    <p className="font-mono text-xs text-[#475569]">
                      {resumeFile.sizeKb} KB · Staged locally in browser memory
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="h-6 w-6 text-[#475569]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                    Drop your Resume PDF here or click to browse
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Extracts claimed timeline locally for UAN consistency matching
                  </p>
                </>
              )}
            </label>
          </div>

          <div className="border-t border-[#E2E8F0] pt-5 flex justify-end">
            <ServiceClosedButton
              size="lg"
              caption="Professional account linking is paused."
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* UAN Inputs */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-card space-y-5">
            <div>
              <label
                htmlFor="uan-number-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                12-Digit Universal Account Number (UAN)
              </label>
              <input
                id="uan-number-input"
                type="text"
                inputMode="numeric"
                value={uanNumber}
                onChange={(e) => handleUanChange(e.target.value)}
                placeholder="XXXX XXXX XXXX"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm tracking-widest text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="employer-name-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  Employer Legal Name
                </label>
                <input
                  id="employer-name-input"
                  type="text"
                  value={employerName}
                  onChange={(e) => setEmployerName(e.target.value)}
                  placeholder="Company Pvt. Ltd."
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="role-title-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                >
                  Role Title
                </label>
                <input
                  id="role-title-input"
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="Senior Software Engineer"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="tenure-label-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Tenure Window
              </label>
              <input
                id="tenure-label-input"
                type="text"
                value={tenureLabel}
                onChange={(e) => setTenureLabel(e.target.value)}
                placeholder="Mar 2023 — Present"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <input
                type="checkbox"
                checked={epfoConsent}
                onChange={(e) => setEpfoConsent(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669]"
              />
              <span className="text-xs sm:text-sm leading-relaxed text-[#0F172A]">
                <strong className="font-semibold">EPFO Read-Only Service History Consent:</strong> Fetch employer entity and joining/exit dates strictly for tenure verification. <strong>Salary figures and PF balances are never read or disclosed.</strong>
              </span>
            </label>

            <div className="pt-2">
              <ServiceClosedButton
                fullWidth
                size="lg"
                caption="EPFO / UAN connector is temporarily closed."
              />
            </div>
          </div>

          {/* Interactive Credential Card Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#0B1220] p-6 text-white shadow-obsidian space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  Verified Profile Credential Preview
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>UAN Confirmed</span>
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#111C30]">
                    <Building2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-white break-words">
                      {employerName.trim() || 'Employer Name'}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-300">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{roleTitle.trim() || 'Role Title'}</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111C30] p-3.5 space-y-2 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Tenure</span>
                    <span className="text-slate-100">{tenureLabel || '—'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">UAN Ledger</span>
                    <span className="text-emerald-400">
                      {uanNumber.trim() ? `•••• •••• ${uanNumber.slice(-4)}` : 'XXXX XXXX XXXX'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Compensation</span>
                    <span className="text-slate-300">Never Disclosed</span>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                This badge renders on your public SLink Verified Profile once EPFO attestation completes.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
