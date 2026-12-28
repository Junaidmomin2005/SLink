import React, { Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  Share2,
  Fingerprint,
  Cpu,
  Lock,
  Activity,
  ChevronDown,
  ServerOff,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Briefcase,
  Video,
  HeartHandshake,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { HOME_FAQS } from '../data/profileData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const TrustSphereCanvas = React.lazy(() => import('../three/TrustSphereCanvas'));

const FRAUD_SOLUTIONS = [
  {
    id: 'ai-impersonation',
    threatTag: 'Threat 01 · Identity & AI Spoofing',
    title: 'Identity Fraud & AI Impersonation',
    problem:
      'Scammers steal photos, clone identities, and use AI deepfakes to pose as real individuals across freelance marketplaces, messaging apps, and online communities.',
    solution:
      'Government ID validation paired with active 3D facial liveness confirms a real, unique human controls the profile—blocking bots and impersonators.',
    icon: Fingerprint,
  },
  {
    id: 'fake-job-profiles',
    threatTag: 'Threat 02 · Credential Fabrication',
    title: 'Fake Job Profiles & Fabricated Resumes',
    problem:
      'Inflated titles, fake company histories, and unverified LinkedIn claims mislead recruiters, startup founders, and families making high-stakes decisions.',
    solution:
      'Consent-based UAN / EPFO tenure verification confirms real employment history and company association without exposing private salary figures.',
    icon: Briefcase,
  },
  {
    id: 'proxy-interviews',
    threatTag: 'Threat 03 · Remote Screening Abuse',
    title: 'Proxy Interviews & Remote Hiring Scams',
    problem:
      'Fraudulent candidates hire third-party proxies to clear remote technical rounds on their behalf, costing engineering teams time, money, and security exposure.',
    solution:
      'Pre-interview active liveness checks verify that the person on the interview call matches the verified candidate before engineering hours are spent.',
    icon: Video,
  },
  {
    id: 'catfishing-matrimonial',
    threatTag: 'Threat 04 · Social & Matchmaking Risk',
    title: 'Catfishing, Fake Accounts & Matrimonial Misrepresentation',
    problem:
      'Unverified profiles, hidden identities, and false career claims turn personal introductions, P2P deals, and matrimonial matches into financial and emotional risks.',
    solution:
      'Unified identity, employment, and social account ownership under one shareable slink.in/@username link—giving both individuals and marriage bureaus reliable verification.',
    icon: HeartHandshake,
  },
];

const USE_CASE_HIGHLIGHTS = [
  {
    audience: 'Individuals',
    title: 'Verified SLink Profile',
    stops: 'Stops identity cloning, catfishing, and OSINT handle harvesting.',
    workflow:
      'Verify Government ID + UAN tenure once, then control 25+ social handles with Public or Locked toggles on your slink.in/@username profile.',
    to: '/workspace',
    cta: 'Open Verification Workspace',
    icon: UserCheck,
  },
  {
    audience: 'Hiring Teams & CTOs',
    title: 'Pre-Interview Gatekeeper',
    stops: 'Stops proxy interviews, resume inflation, and fabricated employer histories.',
    workflow:
      'Run 45-second 3D active liveness checks and EPFO UAN tenure audits before engineering rounds via the Screening Console or REST API.',
    to: '/b2b?segment=business',
    cta: 'Explore Company Screening',
    icon: Building2,
  },
  {
    audience: 'Marriage Bureaus',
    title: 'Matrimonial Trust Certificates',
    stops: 'Stops career misrepresentation, impersonation, and unverified family dossiers.',
    workflow:
      'Issue tamper-evident 3-layer Trust Certificates combining legal ID match, EPFO tenure confirmation, and authentic social ownership.',
    to: '/b2b?segment=bureau',
    cta: 'Explore Bureau Portal',
    icon: HeartHandshake,
  },
];

const SECURITY_PILLARS = [
  {
    id: 'purge',
    tag: '01 · Volatile Enclave',
    title: 'Zero-Storage Memory Purge',
    summary:
      'Government ID payloads and facial liveness frames exist strictly in volatile memory during verification and are zeroed out within 350 ms.',
    metric: '0 bytes raw PII persisted',
    detail:
      'SLink retains only a signed boolean attestation and cryptographic hash—eliminating honeypot database risk for individuals and enterprise partners.',
    icon: ServerOff,
  },
  {
    id: 'disclosure',
    tag: '02 · Selective Disclosure',
    title: 'Consent-Driven Privacy Shield',
    summary:
      'Verify ownership of sensitive personal handles (Instagram, Telegram, Discord) without publishing usernames to public search crawlers.',
    metric: 'Per-handle Public / Locked',
    detail:
      'Recruiters and families see cryptographic confirmation that an account exists and belongs to the verified individual without exposing private handles.',
    icon: EyeOff,
  },
  {
    id: 'ratelimit',
    tag: '03 · Anti-Scraping Defense',
    title: 'IP Rate Limiting & Non-Indexed Routes',
    summary:
      'Public Verified Profiles enforce strict edge IP throttling, X-Robots-Tag noindex headers, and automated scraper pattern blocking.',
    metric: 'Edge WAF + Token Bucket',
    detail:
      'Protects high-signal engineering and matrimonial profiles from automated OSINT harvesting and bulk identity enumeration.',
    icon: Lock,
  },
];

export const HomePage: React.FC = () => {
  useDocumentTitle('SLink — Stop Impersonation, Fake Job Profiles & Identity Fraud');
  const [activeSecurityId, setActiveSecurityId] = useState<string>('purge');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeSecurity =
    SECURITY_PILLARS.find((p) => p.id === activeSecurityId) || SECURITY_PILLARS[0];

  return (
    <div className="bg-white">
      {/* HERO SECTION: Deep Obsidian Navy + Three.js Trust Node Sphere */}
      <section className="relative overflow-hidden bg-[#0B1220] bg-arch-grid-dark text-white">
        <div
          className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-10 h-[360px] w-[360px] rounded-full bg-blue-600/10 blur-[110px]"
          aria-hidden="true"
        />

        <PageShell className="relative py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111C30] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span className="font-mono tracking-wide uppercase">
                  Anti-Impersonation &amp; Identity Trust Protocol
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[50px] lg:leading-[1.08]">
                Stop Impersonation, Fake Job Profiles &amp; Identity Fraud.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Fake identities, fabricated work histories, proxy interviews, and AI impersonation thrive because anyone can fake an online profile. SLink stops digital deception at the source—combining{' '}
                <strong className="text-white">Government Identity</strong>,{' '}
                <strong className="text-white">UAN / EPFO employment verification</strong>, and{' '}
                <strong className="text-white">verified social ownership</strong> into one zero-storage Verified Profile (
                <span className="font-mono text-emerald-300">slink.in/@username</span>).
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  to="/workspace"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 transition-colors hover:bg-[#10B981]"
                >
                  <span>Launch Verification Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/b2b"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111C30] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16233B]"
                >
                  <span>Explore B2B Portal</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 font-mono text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>Zero-Storage Enclave</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>DPDP Act Aligned</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>25+ Social Platforms</span>
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Three.js Node Sphere + Floating Telemetry Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[340px] sm:h-[400px] lg:h-[460px] w-full rounded-3xl border border-white/10 bg-[#0D1628]/80 backdrop-blur-sm overflow-hidden">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-48 w-48 animate-pulse rounded-full border border-emerald-500/30 bg-emerald-500/5" />
                    </div>
                  }
                >
                  <TrustSphereCanvas />
                </Suspense>

                {/* Floating Frosted Telemetry Cards */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.45 }}
                  className="pointer-events-none absolute left-3 top-3 sm:left-5 sm:top-5 rounded-xl border border-white/15 bg-[#111C30]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <Fingerprint className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-white">Identity Verified</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-emerald-300">
                    3D Liveness · DigiLocker Match
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.45 }}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 sm:right-5 rounded-xl border border-white/15 bg-[#111C30]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg hidden sm:block"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-white">UAN Tenure Confirmed</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-slate-300">
                    EPFO Tenure · Salary Redacted
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.45 }}
                  className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 rounded-xl border border-white/15 bg-[#111C30]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-white">
                      Impersonation Blocked
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-slate-300">
                    0x8f4e...31b0 · Memory Purged
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </PageShell>
      </section>

      {/* DEDICATED SECTION DIRECTLY BELOW HERO: THE FRAUD PROBLEMS WE SOLVE */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <PageShell className="py-16 sm:py-20">
          <div className="max-w-3xl space-y-2.5 mb-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
              What SLink Solves
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-4xl">
              The Fraud Problems We Solve
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              Visual trust is broken online. SLink replaces guesswork with verifiable proof across four high-risk threats.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {FRAUD_SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
              const colSpan =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <div
                  key={item.id}
                  className={`${colSpan} rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 shadow-card flex flex-col justify-between space-y-5`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/80 px-3 py-1 font-mono text-[11px] font-semibold text-[#B91C1C]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.threatTag}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>

                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
                        The Problem
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        {item.problem}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/45 p-4">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#059669]">
                      The SLink Solution
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[#0F172A]">
                      {item.solution}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </PageShell>
      </section>

      {/* HOW SLINK WORKS: 3-NODE VERIFICATION ARCHITECTURE */}
      <section className="bg-white bg-arch-grid">
        <PageShell className="py-16 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
              How SLink Works
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-4xl">
              Three Independent Anchors. One Verified SLink Profile.
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every node is engineered to neutralize a specific fraud vector—binding legal identity, statutory employment history, and social account ownership into one verifiable graph.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Node 01: Identity Anchor */}
            <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-[#059669]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>NODE 01 · IDENTITY ANCHOR</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                    Stops fake identities &amp; deepfake impersonation
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                  Government Credential &amp; Active 3D Liveness
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Establishes human presence and legal identity via DigiLocker OTP, Driving License, or travel ID paired with real-time 3D depth contour liveness detection—blocking cloned profiles, bots, and virtual camera relays.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-[#E2E8F0] pt-5">
                <div>
                  <p className="font-mono text-[11px] text-[#475569]">Consent Model</p>
                  <p className="mt-0.5 text-xs font-bold text-[#0F172A]">DPDP Explicit Ledger</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#475569]">Disk Retention</p>
                  <p className="mt-0.5 text-xs font-bold text-[#059669]">Zero Raw PII Stored</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#475569]">Interactive Flow</p>
                  <Link
                    to="/workspace?module=identity"
                    className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline"
                  >
                    <span>Open 4-Step Wizard</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Node 02: Professional & UAN Anchor */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0B1220] p-6 sm:p-8 text-white shadow-obsidian flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-300">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>NODE 02 · PROFESSIONAL &amp; UAN</span>
                  </span>
                </div>
                <p className="mt-3 font-mono text-xs font-semibold text-emerald-300">
                  Stops fake job profiles &amp; resume fraud
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  EPFO / UAN Tenure &amp; Work Domain Verification
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Confirms real employment history through read-only 12-digit UAN service records and corporate MX email checks. Salary figures and provident fund balances are never read or disclosed.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#111C30] p-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">epfo.service_tenure</span>
                  <span className="text-emerald-400">VERIFIED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">compensation_read</span>
                  <span className="text-slate-300">FALSE (BLOCKED)</span>
                </div>
                <Link
                  to="/workspace?module=professional"
                  className="mt-2 inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-emerald-300 hover:underline"
                >
                  <span>Inspect UAN Credential Builder</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Node 03: Digital Social Anchor */}
            <div className="lg:col-span-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 shadow-subtle">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0F172A]">
                      <Share2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                      <span>NODE 03 · DIGITAL SOCIAL ANCHOR</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                      Stops stolen handles &amp; account impersonation
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                    25+ Social, Developer &amp; Creator Platforms with Selective Disclosure
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    Bind GitHub, X, Peerlist, Instagram, Discord, Substack, and Telegram under one canonical SLink Profile. Toggle work handles <strong>Public</strong> while marking personal accounts <strong>Locked</strong> to prevent OSINT scraping.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <Link
                    to="/workspace?module=social"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <span>Configure Social Hub</span>
                  </Link>
                  <Link
                    to="/@name_surname"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#111C30]"
                  >
                    <span>View Verified Profile</span>
                    <ArrowRight className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </PageShell>
      </section>

      {/* USE-CASE HIGHLIGHTS: INDIVIDUALS, HIRING TEAMS, MARRIAGE BUREAUS */}
      <section className="border-t border-[#E2E8F0] bg-white">
        <PageShell className="py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              Use-Case Highlights
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Built for High-Trust People, Hiring Teams &amp; Matchmakers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {USE_CASE_HIGHLIGHTS.map((uc) => {
              const Icon = uc.icon;
              return (
                <div
                  key={uc.audience}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-subtle"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                        {uc.audience}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {uc.title}
                    </h3>

                    <p className="rounded-lg border border-red-200 bg-red-50/70 px-3 py-2 text-xs font-semibold text-[#B91C1C]">
                      {uc.stops}
                    </p>

                    <p className="text-sm leading-relaxed text-[#475569]">{uc.workflow}</p>
                  </div>

                  <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <Link
                      to={uc.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>{uc.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </PageShell>
      </section>

      {/* INTERACTIVE SECURITY HIGHLIGHTS */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
        <PageShell className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Infrastructure Hardening
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Engineered for Zero-Storage Privacy
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Select any security control to inspect how SLink protects sensitive personal and employment metadata from leakage or scraping.
              </p>

              <div className="space-y-2.5 pt-2">
                {SECURITY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isActive = pillar.id === activeSecurity.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveSecurityId(pillar.id)}
                      className={`flex min-h-[56px] w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                        isActive
                          ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-card'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`h-5 w-5 shrink-0 ${
                            isActive ? 'text-[#10B981]' : 'text-[#475569]'
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-bold">{pillar.title}</p>
                          <p
                            className={`font-mono text-[11px] ${
                              isActive ? 'text-slate-300' : 'text-[#475569]'
                            }`}
                          >
                            {pillar.tag}
                          </p>
                        </div>
                      </div>
                      <Activity
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#10B981]' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-card space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <span className="font-mono text-xs font-semibold text-[#059669]">
                    {activeSecurity.tag}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-semibold text-[#0F172A]">
                    {activeSecurity.metric}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    {activeSecurity.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#0F172A] font-medium">
                    {activeSecurity.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {activeSecurity.detail}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#0B1220] p-4 font-mono text-xs text-emerald-300">
                  <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Cpu className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                    <span>Enclave Pipeline Telemetry</span>
                  </div>
                  <p className="leading-relaxed">
                    ingest_payload() → verify_cryptographic_proof() → emit_attestation_hash() → memset_zero(volatile_buffer)
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    to="/security"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    <span>Explore Full Security &amp; System Architecture</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </PageShell>
      </section>

      {/* FAQ ACCORDION */}
      <section className="bg-white">
        <PageShell className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <div className="text-center space-y-2 mb-10">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                Anti-Fraud &amp; Privacy Questions
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC] transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F172A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 text-sm leading-relaxed text-[#475569]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </PageShell>
      </section>
    </div>
  );
};
