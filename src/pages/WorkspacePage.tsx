import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Share2, Fingerprint, Briefcase, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageShell } from '../components/layout/PageShell';
import { SocialHubModule } from '../components/workspace/SocialHubModule';
import { IdentityWizardModule } from '../components/workspace/IdentityWizardModule';
import { ProfessionalUanModule } from '../components/workspace/ProfessionalUanModule';
import { ServiceClosedButton } from '../components/ui/ServiceClosedButton';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type WorkspaceModuleKey = 'social' | 'identity' | 'professional';

const MODULES: Array<{
  key: WorkspaceModuleKey;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    key: 'social',
    label: 'Social ID Integration Hub',
    shortLabel: 'Social Hub',
    subtitle: '25 platforms & selective disclosure',
    icon: Share2,
  },
  {
    key: 'identity',
    label: 'Identity Verification',
    shortLabel: 'Identity Anchor',
    subtitle: '4-step ID & 3D liveness wizard',
    icon: Fingerprint,
  },
  {
    key: 'professional',
    label: 'Professional & UAN Anchor',
    shortLabel: 'Professional & UAN',
    subtitle: 'Work email, resume & EPFO tenure',
    icon: Briefcase,
  },
];

export const WorkspacePage: React.FC = () => {
  useDocumentTitle('Verification Workspace — SLink');
  const [searchParams, setSearchParams] = useSearchParams();

  const initialParam = searchParams.get('module');
  const resolvedInitial: WorkspaceModuleKey =
    initialParam === 'identity' || initialParam === 'professional'
      ? initialParam
      : 'social';

  const [activeModule, setActiveModule] = useState<WorkspaceModuleKey>(resolvedInitial);

  useEffect(() => {
    const param = searchParams.get('module');
    if (param === 'social' || param === 'identity' || param === 'professional') {
      setActiveModule(param);
    }
  }, [searchParams]);

  const selectModule = (key: WorkspaceModuleKey) => {
    setActiveModule(key);
    setSearchParams({ module: key });
  };

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] py-8 sm:py-10">
      <PageShell>
        {/* Top Workspace Header */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 shadow-subtle">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>SLink Verification Workspace</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
              Configure Your 3-Node Trust Graph
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/@name_surname"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
            >
              <span>View Verified Profile</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet Scrollable Pill Switcher */}
        <div className="mb-6 lg:hidden">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.key;
              return (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => selectModule(mod.key)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#0B1220] bg-[#0B1220] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#475569]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{mod.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Sidebar + Active Workbench */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="hidden lg:block lg:col-span-3 space-y-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-subtle space-y-1.5">
                <p className="px-3 pt-1 pb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                  Verification Modules
                </p>
                {MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isActive = activeModule === mod.key;
                  return (
                    <button
                      key={mod.key}
                      type="button"
                      onClick={() => selectModule(mod.key)}
                      className={`relative flex min-h-[60px] w-full items-start gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                        isActive
                          ? 'bg-[#0B1220] text-white'
                          : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#10B981]' : 'text-[#475569]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold">{mod.shortLabel}</p>
                        <p
                          className={`mt-0.5 text-[11px] ${
                            isActive ? 'text-slate-300' : 'text-[#475569]'
                          }`}
                        >
                          {mod.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Publish SLink Verified Profile Card */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-subtle space-y-3">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Public Endpoint
                  </span>
                  <p className="mt-1 font-mono text-xs font-bold text-[#0F172A]">
                    slink.in/@username
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Publish verified nodes to your SLink Verified Profile.
                  </p>
                </div>
                <ServiceClosedButton fullWidth size="sm" />
              </div>
            </div>
          </aside>

          <main className="lg:col-span-9">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
            >
              {activeModule === 'social' && <SocialHubModule />}
              {activeModule === 'identity' && <IdentityWizardModule />}
              {activeModule === 'professional' && <ProfessionalUanModule />}
            </motion.div>
          </main>
        </div>
      </PageShell>
    </div>
  );
};
