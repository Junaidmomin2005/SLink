import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ShieldCheck,
  Copy,
  Check,
  QrCode,
  MapPin,
  Building2,
  Lock,
  ExternalLink,
  X,
  CheckCircle2,
  Clock,
  Fingerprint,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageShell } from '../components/layout/PageShell';
import { DEFAULT_VERIFIED_PROFILE } from '../data/profileData';
import { TrustScoreRing } from '../components/ui/TrustScoreRing';
import { PlatformIcon } from '../components/ui/PlatformIcon';
import { ServiceClosedButton } from '../components/ui/ServiceClosedButton';
import { useClipboard } from '../hooks/useClipboard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const ProfilePage: React.FC = () => {
  const params = useParams<{ handle?: string }>();
  const rawHandle = (params.handle || DEFAULT_VERIFIED_PROFILE.handle).replace(/^@/, '');
  const displayHandle = rawHandle || DEFAULT_VERIFIED_PROFILE.handle;
  const profileUrl = `https://slink.in/@${displayHandle}`;

  useDocumentTitle(`@${displayHandle} — Verified Profile | SLink`);

  const { copied, copy } = useClipboard();
  const [qrModalOpen, setQrModalOpen] = useState(false);

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] py-8 sm:py-12">
      <PageShell className="max-w-5xl space-y-6">
        {/* Verified Profile Header Card */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-card">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {/* Monogram Emblem */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#0B1220] font-display text-2xl font-bold text-white shadow-subtle">
                NS
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                    {DEFAULT_VERIFIED_PROFILE.fullName}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>SLink Verified</span>
                  </span>
                </div>

                <p className="text-sm font-medium text-[#475569]">
                  {DEFAULT_VERIFIED_PROFILE.headline}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{DEFAULT_VERIFIED_PROFILE.location}</span>
                  </span>
                  <span className="font-mono text-[#0F172A]">
                    slink.in/@{displayHandle}
                  </span>
                  <span className="font-mono text-[11px] text-[#059669]">
                    Last Verified: {DEFAULT_VERIFIED_PROFILE.lastVerified}
                  </span>
                </div>
              </div>
            </div>

            {/* Share / Copy & QR Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => copy(profileUrl)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                    <span className="text-[#059669]">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1220] px-4 text-xs font-semibold text-white hover:bg-[#111C30] transition-colors"
              >
                <QrCode className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>QR Code</span>
              </button>
            </div>
          </div>

          {/* Cryptographic Attestation Bar */}
          <div className="mt-6 flex flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[#475569]">
              Attestation ID: <strong className="text-[#0F172A]">{DEFAULT_VERIFIED_PROFILE.attestationId}</strong>
            </span>
            <span className="truncate text-[11px] text-[#475569]">
              {DEFAULT_VERIFIED_PROFILE.cryptographicHash}
            </span>
          </div>
        </div>

        {/* 3-Node Trust Score & Node Breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-subtle flex flex-col items-center justify-center text-center space-y-4">
            <TrustScoreRing score={DEFAULT_VERIFIED_PROFILE.trustScore} size={146} strokeWidth={11} />
            <div>
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                3-Node Trust Index
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Composite verification confidence across Identity, UAN Employment, and Social Ownership.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-3.5">
            <div className="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-subtle flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Fingerprint className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    Node 01 · Identity Verification Pending
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {DEFAULT_VERIFIED_PROFILE.nodes.identity.method}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-amber-700">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{DEFAULT_VERIFIED_PROFILE.nodes.identity.verifiedDate}</span>
              </span>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-subtle flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    Node 02 · UAN Employment Verification Pending
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {DEFAULT_VERIFIED_PROFILE.nodes.professional.method}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-amber-700">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{DEFAULT_VERIFIED_PROFILE.nodes.professional.totalTenure}</span>
              </span>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-subtle flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    Node 03 · Social Ownership Verification Pending
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {DEFAULT_VERIFIED_PROFILE.nodes.social.publicCount} Public links ·{' '}
                    {DEFAULT_VERIFIED_PROFILE.nodes.social.lockedCount} Locked via Selective Disclosure
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-amber-700">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{DEFAULT_VERIFIED_PROFILE.nodes.social.linkedCount} Accounts · Verification Pending</span>
              </span>
            </div>
          </div>
        </div>

        {/* Verified Employment Timeline */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-subtle space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Verified Employment Timeline
              </h2>
              <p className="text-xs text-[#475569]">
                Tenure dates and legal employer entities attested directly against EPFO UAN records.
              </p>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#475569]">
              Salary &amp; PF Balances Redacted
            </span>
          </div>

          <div className="space-y-4">
            {DEFAULT_VERIFIED_PROFILE.employmentTimeline.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      {entry.employer}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>UAN Confirmed</span>
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#475569]">{entry.role}</p>
                  <p className="font-mono text-xs text-[#475569]">
                    {entry.tenure} · {entry.location}
                  </p>
                </div>

                <div className="text-left sm:text-right font-mono text-[11px] text-[#475569]">
                  <p>Establishment Code</p>
                  <p className="font-semibold text-[#0F172A]">{entry.epfoCodeMasked}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Linked Social Accounts (Public vs Locked) */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-subtle space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Verified Social &amp; Developer Ownership
              </h2>
              <p className="text-xs text-[#475569]">
                Public handles open directly; Locked handles prove ownership while shielding usernames from scrapers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DEFAULT_VERIFIED_PROFILE.socialAccounts.map((acc) => {
              const isLocked = acc.visibility === 'Locked';
              return isLocked ? (
                <div
                  key={acc.platformId}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569]">
                      <PlatformIcon platformId={acc.platformId} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0F172A]">{acc.platformName}</p>
                      <p className="truncate text-xs text-[#475569]">
                        Protected by Selective Disclosure
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                    <Lock className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                    <span>Verified</span>
                  </span>
                </div>
              ) : (
                <a
                  key={acc.platformId}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 hover:border-[#1D4ED8] hover:bg-blue-50/25 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                      <PlatformIcon platformId={acc.platformId} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0F172A]">{acc.platformName}</p>
                      <p className="truncate font-mono text-xs text-[#1D4ED8]">{acc.handle}</p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Claim CTA Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6 sm:p-8 text-white shadow-obsidian flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-white">
              Claim Your Verified Profile
            </h2>
            <p className="text-sm text-slate-300">
              Reserve your canonical <span className="font-mono text-emerald-300">slink.in/@username</span> and prove your identity, UAN employment, and social accounts.
            </p>
          </div>

          <ServiceClosedButton size="lg" className="shrink-0" />
        </div>
      </PageShell>

      {/* QR Code Modal */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Verified Profile QR Code"
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-2xl space-y-5"
            >
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                aria-label="Close QR modal"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>

              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                  Verified Profile QR
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                  {DEFAULT_VERIFIED_PROFILE.fullName}
                </h3>
                <p className="font-mono text-xs text-[#475569]">slink.in/@{displayHandle}</p>
              </div>

              <div className="mx-auto inline-flex rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <svg
                  viewBox="0 0 100 100"
                  className="h-44 w-44"
                  aria-label={`QR code for ${profileUrl}`}
                >
                  <rect x="6" y="6" width="24" height="24" rx="3" fill="#0B1220" />
                  <rect x="11" y="11" width="14" height="14" rx="1.5" fill="#FFFFFF" />
                  <rect x="15" y="15" width="6" height="6" fill="#0B1220" />

                  <rect x="70" y="6" width="24" height="24" rx="3" fill="#0B1220" />
                  <rect x="75" y="11" width="14" height="14" rx="1.5" fill="#FFFFFF" />
                  <rect x="79" y="15" width="6" height="6" fill="#0B1220" />

                  <rect x="6" y="70" width="24" height="24" rx="3" fill="#0B1220" />
                  <rect x="11" y="75" width="14" height="14" rx="1.5" fill="#FFFFFF" />
                  <rect x="15" y="79" width="6" height="6" fill="#0B1220" />

                  <rect x="38" y="8" width="8" height="8" fill="#059669" />
                  <rect x="52" y="8" width="10" height="6" fill="#0B1220" />
                  <rect x="38" y="22" width="16" height="6" fill="#0B1220" />
                  <rect x="10" y="38" width="12" height="8" fill="#0B1220" />
                  <rect x="28" y="38" width="8" height="16" fill="#059669" />
                  <rect x="42" y="42" width="16" height="16" rx="3" fill="#059669" />
                  <rect x="46" y="46" width="8" height="8" rx="1" fill="#FFFFFF" />
                  <rect x="64" y="38" width="12" height="8" fill="#0B1220" />
                  <rect x="82" y="38" width="10" height="18" fill="#0B1220" />
                  <rect x="10" y="54" width="14" height="8" fill="#0B1220" />
                  <rect x="64" y="54" width="12" height="10" fill="#0B1220" />
                  <rect x="38" y="66" width="14" height="8" fill="#0B1220" />
                  <rect x="58" y="70" width="12" height="12" fill="#059669" />
                  <rect x="76" y="68" width="16" height="8" fill="#0B1220" />
                  <rect x="38" y="82" width="12" height="12" fill="#0B1220" />
                  <rect x="56" y="86" width="18" height="8" fill="#0B1220" />
                  <rect x="80" y="82" width="14" height="12" fill="#0B1220" />
                </svg>
              </div>

              <button
                type="button"
                onClick={() => copy(profileUrl)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
              >
                {copied ? <Check className="h-4 w-4 text-[#059669]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Profile URL Copied' : 'Copy Profile URL'}</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
