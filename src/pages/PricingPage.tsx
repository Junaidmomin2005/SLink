import React from 'react';
import { CheckCircle2, ShieldCheck, Building2, HeartHandshake } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { ServiceClosedButton } from '../components/ui/ServiceClosedButton';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const PricingPage: React.FC = () => {
  useDocumentTitle('Pricing — SLink');

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] py-12 sm:py-16">
      <PageShell className="space-y-12">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Transparent Verification Economics
          </span>
          <h1 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Pay-Per-Check Infrastructure. Zero Forced Subscriptions.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
            Individuals publish a public Verified Profile at no cost. Hiring teams and marriage bureaus pay strictly per verified attestation—with prepaid credits that never expire.
          </p>
        </div>

        {/* 3 Realistic Tiers */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {/* Tier 1: Individual Verified Profile */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-subtle">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                  For Individuals
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Verified SLink Profile
                </h2>
                <p className="mt-1 text-xs text-[#475569]">
                  Canonical `slink.in/@username` profile with selective social disclosure.
                </p>
              </div>

              <div className="border-y border-[#E2E8F0] py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-[#0F172A]">
                    Free
                  </span>
                  <span className="text-xs text-[#475569]">Public Social Profile</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-[#059669]">
                  ₹199 one-time · Verified Identity &amp; UAN Badge
                </p>
              </div>

              <ul className="space-y-3 text-sm text-[#0F172A]">
                {[
                  '25+ Social & Developer platform integrations',
                  'Per-handle Public or Locked privacy toggles',
                  'One-time DigiLocker + 3D Liveness attestation',
                  'UAN / EPFO employment tenure badge',
                  'Shareable QR & cryptographic hash seal',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#059669] mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-[#475569]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E2E8F0]">
              <ServiceClosedButton fullWidth size="md" />
            </div>
          </div>

          {/* Tier 2: Startup & Hiring Teams (Featured Dark Card) */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1220] p-6 sm:p-8 text-white shadow-obsidian">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-[#10B981]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  Prepaid Credit Wallet
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Startup &amp; Hiring Teams
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Pre-interview anti-proxy liveness gatekeeper &amp; UAN employment audits.
                </p>
              </div>

              <div className="border-y border-white/10 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-white">
                    ₹100–₹150
                  </span>
                  <span className="text-xs text-slate-300">/ verification check</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-emerald-300">
                  Credits never expire during hiring freezes
                </p>
              </div>

              <ul className="space-y-3 text-sm">
                {[
                  'Pre-Round 3D Active Liveness Gatekeeper',
                  'EPFO UAN tenure audit (salary never exposed)',
                  'GitHub & developer ownership verification',
                  'Candidate Screening Console & risk flags',
                  'REST API + signed JSON webhook integration',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-slate-200">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <ServiceClosedButton fullWidth size="md" />
            </div>
          </div>

          {/* Tier 3: Marriage Bureau Partner */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-subtle">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  For Matchmakers
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Marriage Bureau Partner
                </h2>
                <p className="mt-1 text-xs text-[#475569]">
                  3-layer family trust certificates for boutique &amp; offline matchmaking bureaus.
                </p>
              </div>

              <div className="border-y border-[#E2E8F0] py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-[#0F172A]">
                    ₹500
                  </span>
                  <span className="text-xs text-[#475569]">/ Trust Certificate</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-[#1D4ED8]">
                  Built-in partner upsell margin · Zero retainer
                </p>
              </div>

              <ul className="space-y-3 text-sm">
                {[
                  'Printable SLink Matrimonial Trust Certificate',
                  'Government ID & live biometric match',
                  'EPFO UAN employer & tenure verification',
                  'Social footprint authenticity audit',
                  'QR verification seal for family sharing',
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#059669] mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-[#475569]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E2E8F0]">
              <ServiceClosedButton fullWidth size="md" />
            </div>
          </div>
        </div>
      </PageShell>
    </div>
  );
};
