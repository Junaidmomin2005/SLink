import React, { useMemo, useState } from 'react';
import {
  Search,
  ShieldAlert,
  CheckCircle2,
  X,
  KeyRound,
  Wallet,
  Terminal,
  Copy,
  Check,
  ChevronRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CANDIDATE_SCREENING_RECORDS,
  CandidateScreeningRecord,
  ScreeningStatus,
  B2B_CREDIT_PACKS,
  SCREENING_CURL_SNIPPET,
  SCREENING_WEBHOOK_SNIPPET,
} from '../../data/b2bData';
import { StatusBadge } from '../ui/StatusBadge';
import { ServiceClosedButton } from '../ui/ServiceClosedButton';
import { useClipboard } from '../../hooks/useClipboard';

const FILTER_TABS: Array<'All' | ScreeningStatus> = [
  'All',
  'Verified',
  'Pending',
  'Risk Flagged',
];

export const BusinessScreeningPortal: React.FC = () => {
  // Pre-Interview Screening Form
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [targetRole, setTargetRole] = useState('Senior Backend Engineer');
  const [interviewSlot, setInterviewSlot] = useState('2026-12-28T15:00');
  const [selectedChecks, setSelectedChecks] = useState({
    liveness: true,
    uan: true,
    github: true,
  });

  // Screening Console Filters & Drawer
  const [tableSearch, setTableSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ScreeningStatus>('All');
  const [activeCandidate, setActiveCandidate] =
    useState<CandidateScreeningRecord | null>(null);

  // Prepaid Credit Wallet & Code Tabs
  const [selectedPackId, setSelectedPackId] = useState('pack-100');
  const [monthlyChecks, setMonthlyChecks] = useState(120);
  const [snippetTab, setSnippetTab] = useState<'curl' | 'webhook'>('curl');
  const { copied, copy } = useClipboard();

  const filteredCandidates = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return CANDIDATE_SCREENING_RECORDS.filter((rec) => {
      const matchesStatus = statusFilter === 'All' || rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.candidateName.toLowerCase().includes(q) ||
        rec.targetRole.toLowerCase().includes(q) ||
        rec.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [tableSearch, statusFilter]);

  const activePack = useMemo(() => {
    return (
      B2B_CREDIT_PACKS.find((p) => p.id === selectedPackId) || B2B_CREDIT_PACKS[1]
    );
  }, [selectedPackId]);

  const unitRateByVolume = useMemo(() => {
    if (monthlyChecks >= 1000) return 100;
    if (monthlyChecks >= 400) return 115;
    if (monthlyChecks >= 100) return 130;
    return 145;
  }, [monthlyChecks]);

  const badgeVariantFor = (status: ScreeningStatus) => {
    if (status === 'Verified') return 'verified' as const;
    if (status === 'Pending') return 'pending' as const;
    return 'flagged' as const;
  };

  return (
    <div className="space-y-8">
      {/* Top Grid: Pre-Interview Screening Request + Anti-Proxy Guardrail Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-card space-y-5">
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Pre-Interview Gatekeeper
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
              Dispatch Candidate Verification Invite
            </h3>
            <p className="text-xs text-[#475569]">
              Require 3D liveness &amp; UAN employment verification 30 minutes prior to live technical coding rounds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="biz-cand-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Candidate Name
              </label>
              <input
                id="biz-cand-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Siddharth Nair"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="biz-cand-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Candidate Email
              </label>
              <input
                id="biz-cand-email"
                type="email"
                value={candidateEmail}
                onChange={(e) => setCandidateEmail(e.target.value)}
                placeholder="candidate@domain.com"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="biz-target-role"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Target Engineering Role
              </label>
              <input
                id="biz-target-role"
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="biz-interview-time"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Scheduled Interview Slot
              </label>
              <input
                id="biz-interview-time"
                type="datetime-local"
                value={interviewSlot}
                onChange={(e) => setInterviewSlot(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Required Screening Nodes
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { key: 'liveness' as const, label: 'Pre-Round 3D Liveness Gatekeeper' },
                { key: 'uan' as const, label: 'UAN Employment Tenure Audit' },
                { key: 'github' as const, label: 'GitHub / Social Ownership Match' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    setSelectedChecks((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                  }
                  className={`flex min-h-[48px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    selectedChecks[item.key]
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

          <div className="border-t border-[#E2E8F0] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-medium text-[#475569]">
              Action: <strong className="text-[#0F172A]">Send Candidate Verification Invite</strong>
            </span>
            <ServiceClosedButton size="md" />
          </div>
        </div>

        {/* Anti-Proxy Risk Summary Card */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#0B1220] p-6 text-white shadow-obsidian flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold">
                  Anti-Proxy Interview Protocol
                </h3>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                Active Policy
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#111C30] p-3.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">Gatekeeper SLA</p>
                <p className="mt-1 font-display text-xl font-bold text-white">45 sec</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Avg candidate check</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111C30] p-3.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">Pay-Per-Check</p>
                <p className="mt-1 font-display text-xl font-bold text-emerald-400">₹100–₹145</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Zero monthly lock-in</p>
              </div>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5" aria-hidden="true" />
                <span>Flags virtual camera / synthetic face frame injection before your engineer joins the call.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5" aria-hidden="true" />
                <span>Cross-checks claimed resume tenure against EPFO UAN employer records.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5" aria-hidden="true" />
                <span>Unused wallet credits never expire during hiring freezes.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111C30] p-3.5 text-xs text-slate-300 flex items-center justify-between">
            <span>Webhook Latency (IN-WEST)</span>
            <span className="font-mono text-emerald-400">310 ms p95</span>
          </div>
        </div>
      </div>

      {/* Candidate Screening Console */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-card space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Candidate Screening Console
            </h3>
            <p className="text-xs text-[#475569]">
              Click any candidate row to inspect cryptographic attestation nodes and risk diagnostics.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                aria-label="Filter screening candidates"
                placeholder="Search name, role, or ID..."
                className="min-h-[40px] w-full sm:w-56 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-9 pr-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                    statusFilter === tab
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left">
            <thead className="bg-[#F8FAFC]">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Target Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Confidence</th>
                <th className="px-4 py-3">UAN Match</th>
                <th className="px-4 py-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white text-sm">
              {filteredCandidates.map((rec) => (
                <tr
                  key={rec.id}
                  onClick={() => setActiveCandidate(rec)}
                  className="cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                >
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-[#0F172A]">{rec.candidateName}</p>
                    <p className="font-mono text-[11px] text-[#475569]">{rec.id}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-xs font-medium text-[#0F172A]">{rec.targetRole}</p>
                    <p className="text-[11px] text-[#475569]">{rec.scheduledAt}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge variant={badgeVariantFor(rec.status)} label={rec.status} />
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#0F172A]">
                    {rec.confidenceScore !== null ? `${rec.confidenceScore.toFixed(1)}%` : '—'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">{rec.uanMatch}</td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCandidate(rec);
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50"
                    >
                      <span>Details</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCandidates.length === 0 && (
            <div className="p-8 text-center text-sm text-[#475569]">
              No screening records match your current filter.
            </div>
          )}
        </div>
      </div>

      {/* Prepaid API Credit Wallet & Developer Integration */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Prepaid Wallet */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-card space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Prepaid API Credit Wallet
              </h3>
            </div>
            <span className="font-mono text-xs text-[#059669]">Credits Never Expire</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {B2B_CREDIT_PACKS.map((pack) => {
              const isSelected = pack.id === selectedPackId;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedPackId(pack.id)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-[#1D4ED8] bg-blue-50/60 ring-2 ring-[#1D4ED8]/15'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-bold text-[#0F172A]">
                      {pack.credits} Checks
                    </span>
                    {pack.badge && (
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9.5px] font-bold text-[#059669]">
                        {pack.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-[#0F172A]">
                    ₹{pack.totalInr.toLocaleString('en-IN')}
                  </p>
                  <p className="font-mono text-[11px] text-[#475569]">
                    ₹{pack.pricePerCheckInr} / check
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-[#475569]">Monthly Volume Estimator</span>
              <span className="font-mono font-bold text-[#0F172A]">
                {monthlyChecks} checks/mo @ ₹{unitRateByVolume}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={1500}
              step={10}
              value={monthlyChecks}
              onChange={(e) => setMonthlyChecks(Number(e.target.value))}
              aria-label="Estimated monthly verification checks"
              className="w-full accent-[#1D4ED8]"
            />
            <div className="flex justify-between text-xs pt-1">
              <span className="text-[#475569]">Selected Pack ({activePack.credits} checks)</span>
              <span className="font-mono font-bold text-[#0F172A]">
                ₹{activePack.totalInr.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-xs font-semibold text-[#0F172A]">Purchase API Credits</p>
            <ServiceClosedButton fullWidth size="md" />
          </div>
        </div>

        {/* Developer API & Webhook Integration Panel */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0B1220] p-5 sm:p-6 text-white shadow-obsidian flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-white">
                  ATS &amp; Webhook Integration
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSnippetTab('curl')}
                  className={`min-h-[34px] rounded-lg px-3 font-mono text-xs font-semibold transition-colors ${
                    snippetTab === 'curl'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#111C30] text-slate-300 hover:text-white'
                  }`}
                >
                  cURL Request
                </button>
                <button
                  type="button"
                  onClick={() => setSnippetTab('webhook')}
                  className={`min-h-[34px] rounded-lg px-3 font-mono text-xs font-semibold transition-colors ${
                    snippetTab === 'webhook'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#111C30] text-slate-300 hover:text-white'
                  }`}
                >
                  Webhook JSON
                </button>
              </div>
            </div>

            <div className="relative rounded-xl border border-white/10 bg-[#070C16] p-4">
              <button
                type="button"
                onClick={() =>
                  copy(
                    snippetTab === 'curl'
                      ? SCREENING_CURL_SNIPPET
                      : SCREENING_WEBHOOK_SNIPPET,
                  )
                }
                className="absolute right-3 top-3 inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111C30] px-2.5 text-[11px] font-medium text-slate-300 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <pre className="overflow-x-auto pr-16 font-mono text-xs leading-relaxed text-emerald-300">
                <code>
                  {snippetTab === 'curl'
                    ? SCREENING_CURL_SNIPPET
                    : SCREENING_WEBHOOK_SNIPPET}
                </code>
              </pre>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <KeyRound className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span>Generate Live API Key</span>
            </div>
            <ServiceClosedButton size="md" />
          </div>
        </div>
      </div>

      {/* Candidate Detail Drawer */}
      <AnimatePresence>
        {activeCandidate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0B1220]/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Candidate Screening Details"
            onClick={() => setActiveCandidate(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#475569]">
                    {activeCandidate.id}
                  </span>
                  <h4 className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
                    {activeCandidate.candidateName}
                  </h4>
                  <p className="font-mono text-xs text-[#475569]">{activeCandidate.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCandidate(null)}
                  aria-label="Close candidate details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-slate-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <StatusBadge
                  variant={badgeVariantFor(activeCandidate.status)}
                  label={activeCandidate.status}
                />
                <span className="font-mono text-xs text-[#475569]">
                  {activeCandidate.scheduledAt}
                </span>
              </div>

              <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#475569]">Target Role</span>
                  <span className="font-semibold text-[#0F172A] text-right">
                    {activeCandidate.targetRole}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#475569]">Interview Round</span>
                  <span className="font-semibold text-[#0F172A] text-right">
                    {activeCandidate.roundLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#475569]">3D Liveness</span>
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {activeCandidate.livenessStatus}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#475569]">UAN Employment</span>
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {activeCandidate.uanMatch}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#475569]">GitHub / Social</span>
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {activeCandidate.githubOwnership}
                  </span>
                </div>
                <div className="flex justify-between gap-2 border-t border-[#E2E8F0] pt-2.5">
                  <span className="text-[#475569]">Attestation ID</span>
                  <span className="font-mono text-[#1D4ED8]">
                    {activeCandidate.attestationId}
                  </span>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Telemetry Notes
                </h5>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                  {activeCandidate.notes}
                </p>
              </div>

              <div className="border-t border-[#E2E8F0] pt-5 space-y-2">
                <p className="text-xs font-semibold text-[#475569]">
                  Re-trigger Pre-Round Liveness Gatekeeper
                </p>
                <ServiceClosedButton fullWidth size="md" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
