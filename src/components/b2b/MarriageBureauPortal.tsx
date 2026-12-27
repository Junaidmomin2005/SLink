import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  FileCheck2,
  X,
  CheckCircle2,
  Users,
  Calculator,
  Printer,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ServiceClosedButton } from '../ui/ServiceClosedButton';
import { SLinkLogo } from '../ui/SLinkLogo';

const SLINK_REPORT_FEE_INR = 500;

export const MarriageBureauPortal: React.FC = () => {
  // Interactive Bureau Intake Form
  const [bureauName, setBureauName] = useState('Aarav & Associates Matrimony');
  const [bureauRefId, setBureauRefId] = useState('MB-BLR-4092');
  const [candidateName, setCandidateName] = useState('Raghavendra Menon');
  const [candidateContact, setCandidateContact] = useState('+91 98450 XXXXX');
  const [checks, setChecks] = useState({
    identityLiveness: true,
    uanTenure: true,
    socialOwnership: true,
  });

  // Report Preview Modal
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Partner Revenue Calculator
  const [monthlyProfiles, setMonthlyProfiles] = useState(40);
  const [bureauFeeInr, setBureauFeeInr] = useState(1800);

  const revenueStats = useMemo(() => {
    const gross = monthlyProfiles * bureauFeeInr;
    const slinkCost = monthlyProfiles * SLINK_REPORT_FEE_INR;
    const netEarnings = Math.max(0, gross - slinkCost);
    const marginPct = bureauFeeInr > 0 ? Math.round(((bureauFeeInr - SLINK_REPORT_FEE_INR) / bureauFeeInr) * 100) : 0;
    return { gross, slinkCost, netEarnings, marginPct };
  }, [monthlyProfiles, bureauFeeInr]);

  const toggleCheck = (key: keyof typeof checks) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* 3-Layer Family Trust Breakdown */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            step: 'Layer 01',
            title: 'Government ID & Liveness Match',
            detail:
              'Confirms legal identity, date of birth, and live biometric ownership—preventing impersonation and stale photographs.',
          },
          {
            step: 'Layer 02',
            title: 'UAN / EPFO Employment Tenure',
            detail:
              'Verifies employer legal entity and service dates via EPFO read-only audit without exposing sensitive salary figures.',
          },
          {
            step: 'Layer 03',
            title: 'Social Footprint Authenticity',
            detail:
              'Validates genuine multi-year ownership across social and professional handles with family-safe selective disclosure.',
          },
        ].map((card) => (
          <div
            key={card.step}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-subtle"
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              {card.step}
            </span>
            <h3 className="mt-1.5 font-display text-base font-bold text-[#0F172A]">
              {card.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{card.detail}</p>
          </div>
        ))}
      </div>

      {/* Main Split: Intake Form + Revenue Calculator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bureau Verification Request Form */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Matrimonial Trust Verification Request
              </h3>
              <p className="text-xs text-[#475569]">
                Prepare a candidate dossier and preview the official SLink Trust Certificate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReportModalOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#1D4ED8] bg-blue-50 px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-100/70 transition-colors"
            >
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Preview Official Verification Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bureau-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Marriage Bureau Name
              </label>
              <input
                id="bureau-name"
                type="text"
                value={bureauName}
                onChange={(e) => setBureauName(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="bureau-ref-id"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Bureau Reference ID
              </label>
              <input
                id="bureau-ref-id"
                type="text"
                value={bureauRefId}
                onChange={(e) => setBureauRefId(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mb-candidate-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Candidate Full Name
              </label>
              <input
                id="mb-candidate-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mb-candidate-contact"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Candidate Contact (Mobile / Email)
              </label>
              <input
                id="mb-candidate-contact"
                type="text"
                value={candidateContact}
                onChange={(e) => setCandidateContact(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Included Verification Layers
            </span>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { key: 'identityLiveness' as const, label: 'Identity & Liveness Match' },
                { key: 'uanTenure' as const, label: 'UAN / Employment Tenure' },
                { key: 'socialOwnership' as const, label: 'Social Profile Ownership' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleCheck(item.key)}
                  className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    checks[item.key]
                      ? 'border-emerald-300 bg-emerald-50 text-[#059669]'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E2E8F0] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-[#475569]">
              SLink Partner Fee: <strong className="font-mono text-[#0F172A]">₹{SLINK_REPORT_FEE_INR}</strong> per Trust Certificate
            </span>
            <ServiceClosedButton
              size="lg"
              caption="Bureau request submission & partner onboarding are closed."
            />
          </div>
        </div>

        {/* Partner Revenue Calculator */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#0B1220] p-6 text-white shadow-obsidian flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Calculator className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-white">
                  Partner Revenue Calculator
                </h3>
              </div>
              <span className="font-mono text-xs text-emerald-400">
                {revenueStats.marginPct}% Margin
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Monthly Verified Profiles</span>
                <span className="font-mono font-bold text-white">{monthlyProfiles} profiles</span>
              </div>
              <input
                type="range"
                min={5}
                max={250}
                step={5}
                value={monthlyProfiles}
                onChange={(e) => setMonthlyProfiles(Number(e.target.value))}
                aria-label="Monthly verified profiles"
                className="mt-2 w-full accent-[#10B981]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Bureau Client Service Fee</span>
                <span className="font-mono font-bold text-white">
                  ₹{bureauFeeInr.toLocaleString('en-IN')} / profile
                </span>
              </div>
              <input
                type="range"
                min={700}
                max={5000}
                step={100}
                value={bureauFeeInr}
                onChange={(e) => setBureauFeeInr(Number(e.target.value))}
                aria-label="Bureau client service fee"
                className="mt-2 w-full accent-[#10B981]"
              />
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111C30] p-4 space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Gross Monthly Billing</span>
                <span className="font-mono text-slate-200">
                  ₹{revenueStats.gross.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">
                  SLink Verification Fee (₹500 × {monthlyProfiles})
                </span>
                <span className="font-mono text-slate-300">
                  − ₹{revenueStats.slinkCost.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="border-t border-white/10 pt-2.5 flex justify-between items-baseline">
                <span className="text-xs font-semibold text-emerald-300">
                  Net Partner Earnings
                </span>
                <span className="font-display text-2xl font-bold text-white">
                  ₹{revenueStats.netEarnings.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Users className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span>Zero setup retainer. Pay only per verified Trust Certificate.</span>
            </div>
            <ServiceClosedButton fullWidth size="md" />
          </div>
        </div>
      </div>

      {/* Interactive Trust Report Preview Modal */}
      <AnimatePresence>
        {reportModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Official SLink Matrimonial Trust Certificate"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                aria-label="Close report preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-slate-50"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Printable Trust Certificate Layout */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 pr-10">
                <SLinkLogo variant="dark" size="sm" />
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>MATRIMONIAL TRUST CERTIFICATE</span>
                  </span>
                  <p className="mt-1 font-mono text-[11px] text-[#475569]">
                    REF: {bureauRefId || 'MB-BLR-4092'} · SLK-CERT-88219
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                    Verified Candidate
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-[#0F172A]">
                    {candidateName || 'Raghavendra Menon'}
                  </p>
                  <p className="font-mono text-xs text-[#475569]">{candidateContact}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                    Issuing Partner Bureau
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#0F172A]">
                    {bureauName || 'Aarav & Associates Matrimony'}
                  </p>
                  <p className="font-mono text-xs text-[#059669]">Attested · 26 Dec 2026</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    enabled: checks.identityLiveness,
                    title: 'Node 01 · Identity & Active 3D Liveness',
                    status: 'MATCH CONFIRMED',
                    detail: 'DigiLocker Government ID verified against live biometric capture.',
                  },
                  {
                    enabled: checks.uanTenure,
                    title: 'Node 02 · UAN / EPFO Employment Tenure',
                    status: 'TENURE VERIFIED',
                    detail: 'Continuous 5 yrs 2 mos corporate employment confirmed via EPFO service ledger. Salary omitted.',
                  },
                  {
                    enabled: checks.socialOwnership,
                    title: 'Node 03 · Digital Social Ownership',
                    status: 'AUTHENTICATED',
                    detail: '4 social & professional profiles cryptographically verified to candidate.',
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className={`rounded-xl border p-3.5 ${
                      row.enabled
                        ? 'border-emerald-200 bg-emerald-50/35'
                        : 'border-[#E2E8F0] bg-slate-50 opacity-55'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">{row.title}</span>
                      <span className="font-mono text-[11px] font-bold text-[#059669]">
                        {row.enabled ? row.status : 'NOT SELECTED'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#475569]">{row.detail}</p>
                  </div>
                ))}
              </div>

              {/* QR Verification Seal & Zero-Storage Footer */}
              <div className="mt-6 flex flex-col gap-4 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 56 56"
                    className="h-14 w-14 shrink-0 rounded-lg border border-[#E2E8F0] bg-white p-1"
                    aria-label="QR Verification Seal"
                  >
                    <rect x="4" y="4" width="14" height="14" fill="#0F172A" />
                    <rect x="7" y="7" width="8" height="8" fill="#FFF" />
                    <rect x="9" y="9" width="4" height="4" fill="#0F172A" />
                    <rect x="38" y="4" width="14" height="14" fill="#0F172A" />
                    <rect x="41" y="7" width="8" height="8" fill="#FFF" />
                    <rect x="43" y="9" width="4" height="4" fill="#0F172A" />
                    <rect x="4" y="38" width="14" height="14" fill="#0F172A" />
                    <rect x="7" y="41" width="8" height="8" fill="#FFF" />
                    <rect x="9" y="43" width="4" height="4" fill="#0F172A" />
                    <rect x="24" y="6" width="8" height="4" fill="#059669" />
                    <rect x="22" y="22" width="12" height="12" fill="#059669" />
                    <rect x="38" y="24" width="10" height="6" fill="#0F172A" />
                    <rect x="24" y="40" width="14" height="10" fill="#0F172A" />
                    <rect x="42" y="38" width="10" height="14" fill="#0F172A" />
                  </svg>
                  <div className="text-[11px] text-[#475569]">
                    <p className="font-semibold text-[#0F172A]">Zero-Storage Attestation Seal</p>
                    <p className="font-mono">slink.in/verify/SLK-CERT-88219</p>
                    <p>Raw government IDs &amp; biometrics purged from memory.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print Certificate</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
