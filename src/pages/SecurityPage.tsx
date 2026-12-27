import React, { useState } from 'react';
import {
  Cpu,
  ShieldCheck,
  EyeOff,
  FileCheck2,
  Video,
  Lock,
  ArrowRight,
  ServerOff,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface PurgeStage {
  id: string;
  step: string;
  title: string;
  duration: string;
  description: string;
  memoryState: string;
  diskState: string;
}

const PURGE_STAGES: PurgeStage[] = [
  {
    id: 'ingest',
    step: 'Stage 01',
    title: 'In-Memory Enclave Verification',
    duration: '0–190 ms',
    description:
      'DigiLocker XML, EPFO service history, and 3D liveness tensors are decrypted exclusively inside an isolated RAM enclave.',
    memoryState: 'TLS 1.3 Ephemeral Buffer (Encrypted RAM)',
    diskState: '0 bytes written',
  },
  {
    id: 'flip',
    step: 'Stage 02',
    title: 'Cryptographic State Flip',
    duration: '190–280 ms',
    description:
      'Verifier computes an Ed25519 signed attestation hash (`verified: true`, employer tenure window, timestamp) with zero raw PII fields.',
    memoryState: 'Computing Ed25519 Attestation Signature',
    diskState: 'Signed Attestation Hash Only (142 bytes)',
  },
  {
    id: 'purge',
    step: 'Stage 03',
    title: 'Immediate Volatile Memory Purge',
    duration: '280–350 ms',
    description:
      'Enclave buffers are cryptographically overwritten with zeros before the HTTP response returns to the client.',
    memoryState: 'memset_zero() Completed — Buffer Freed',
    diskState: '0 bytes raw ID or biometric imagery',
  },
];

export const SecurityPage: React.FC = () => {
  useDocumentTitle('Security & System Architecture — SLink');
  const [selectedStageId, setSelectedStageId] = useState<string>('ingest');

  const activeStage =
    PURGE_STAGES.find((s) => s.id === selectedStageId) || PURGE_STAGES[0];

  return (
    <div className="bg-white">
      {/* Dark Header */}
      <section className="border-b border-white/10 bg-[#0B1220] bg-arch-grid-dark py-14 sm:py-20 text-white">
        <PageShell>
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Security &amp; System Architecture</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Zero-Storage Verification Infrastructure
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              SLink is architected so that even a full infrastructure snapshot contains zero Aadhaar numbers, zero passport scans, zero facial imagery, and zero salary figures.
            </p>
          </div>
        </PageShell>
      </section>

      {/* Interactive 1: Zero-Storage Memory Purge Pipeline */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-16">
        <PageShell className="space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                Architecture Component 01
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
                Zero-Storage Memory Purge Pipeline
              </h2>
            </div>
            <p className="text-xs font-mono text-[#475569]">
              Click any pipeline stage to inspect memory &amp; disk state
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PURGE_STAGES.map((stage, idx) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`relative rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#0B1220] bg-[#0B1220] text-white shadow-obsidian'
                      : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? 'text-[#10B981]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? 'text-slate-300' : 'text-[#475569]'
                      }`}
                    >
                      {stage.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold">{stage.title}</h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {stage.description}
                  </p>
                  {idx < PURGE_STAGES.length - 1 && (
                    <ArrowRight
                      className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 z-10"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Enclave Inspector Console */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-subtle grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#1D4ED8]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Volatile Enclave RAM State</span>
              </div>
              <p className="mt-2 font-mono text-xs sm:text-sm font-semibold text-[#0F172A]">
                {activeStage.memoryState}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/45 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#059669]">
                <ServerOff className="h-4 w-4" aria-hidden="true" />
                <span>Persistent Disk Storage</span>
              </div>
              <p className="mt-2 font-mono text-xs sm:text-sm font-semibold text-[#0F172A]">
                {activeStage.diskState}
              </p>
            </div>
          </div>
        </PageShell>
      </section>

      {/* Remaining 3 Core Architectural Pillars */}
      <section className="py-14 sm:py-20 bg-white bg-arch-grid">
        <PageShell className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 2. Selective Disclosure & Anti-OSINT Defense */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Architecture Component 02
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Selective Disclosure &amp; Anti-OSINT Defense
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                Individuals toggle each of 25+ linked accounts between Public and Locked. Locked profiles emit verified ownership proofs without leaking usernames.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#0F172A]">
              <li className="flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>X-Robots-Tag: noindex, nofollow</span>
              </li>
              <li className="flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>Per-IP Edge Rate Limiting</span>
              </li>
            </ul>
          </div>

          {/* 3. Consent Ledger & DPDP Readiness */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                Architecture Component 03
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Consent Ledger &amp; DPDP Readiness
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                Every Identity, EPFO UAN, and B2B screening check requires an immutable, purpose-bound consent artifact signed prior to execution.
              </p>
            </div>
            <ul className="space-y-2 border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#0F172A]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>Auditable Consent Receipt ID</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>Purpose-Scoped EPFO Read Access</span>
              </li>
            </ul>
          </div>

          {/* 4. Pre-Interview Active Liveness Protocol */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6 text-white shadow-obsidian flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-[#10B981]">
                <Video className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Architecture Component 04
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                Pre-Interview Active Liveness Protocol
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Executed immediately prior to technical interview rounds to defeat proxy candidates, virtual camera pipes, and synthetic face swaps.
              </p>
            </div>
            <ul className="space-y-2 border-t border-white/10 pt-4 font-mono text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                <span>3D Depth Contour Challenge</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                <span>Virtual Camera Driver Detection</span>
              </li>
            </ul>
          </div>
        </PageShell>
      </section>
    </div>
  );
};
