import React, { useMemo, useState } from 'react';
import {
  Search,
  Globe,
  Lock,
  Check,
  ExternalLink,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';
import {
  SOCIAL_PLATFORMS,
  PLATFORM_CATEGORIES,
  PlatformCategory,
  SocialPlatform,
  formatPlatformHandle,
} from '../../data/platforms';
import { PlatformIcon } from '../ui/PlatformIcon';
import { ServiceClosedButton } from '../ui/ServiceClosedButton';

interface LinkedPlatformState {
  handle: string;
  visibility: 'Public' | 'Locked';
  added: boolean;
}

const INITIAL_SELECTIONS: Record<string, LinkedPlatformState> = {
  github: { handle: 'name_surname', visibility: 'Public', added: true },
  x: { handle: '@name_surname', visibility: 'Public', added: true },
  instagram: { handle: '@name_surname', visibility: 'Locked', added: true },
  peerlist: { handle: 'name_surname', visibility: 'Public', added: true },
};

export const SocialHubModule: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | PlatformCategory>('All');
  const [selectedPlatformId, setSelectedPlatformId] = useState<string>('github');
  const [linkedMap, setLinkedMap] = useState<Record<string, LinkedPlatformState>>(
    INITIAL_SELECTIONS,
  );

  const filteredPlatforms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SOCIAL_PLATFORMS.filter((platform) => {
      const matchesCat =
        activeCategory === 'All' || platform.category === activeCategory;
      const matchesSearch =
        !q ||
        platform.name.toLowerCase().includes(q) ||
        platform.category.toLowerCase().includes(q) ||
        platform.domainPrefix.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const activePlatform: SocialPlatform = useMemo(() => {
    return (
      SOCIAL_PLATFORMS.find((p) => p.id === selectedPlatformId) ||
      SOCIAL_PLATFORMS[0]
    );
  }, [selectedPlatformId]);

  const activeEntry: LinkedPlatformState = linkedMap[activePlatform.id] || {
    handle: '',
    visibility: 'Public',
    added: false,
  };

  const updatePlatformState = (
    platformId: string,
    patch: Partial<LinkedPlatformState>,
  ) => {
    setLinkedMap((prev) => {
      const current = prev[platformId] || {
        handle: '',
        visibility: 'Public' as const,
        added: false,
      };
      const next: LinkedPlatformState = {
        ...current,
        ...patch,
      };
      if (patch.handle !== undefined) {
        next.added = patch.handle.trim().length > 0;
      }
      return {
        ...prev,
        [platformId]: next,
      };
    });
  };

  const toggleVisibility = (platformId: string) => {
    const current = linkedMap[platformId] || {
      handle: '',
      visibility: 'Public' as const,
      added: false,
    };
    updatePlatformState(platformId, {
      visibility: current.visibility === 'Public' ? 'Locked' : 'Public',
    });
  };

  const activeStack = useMemo(() => {
    return SOCIAL_PLATFORMS.filter((p) => linkedMap[p.id]?.added && linkedMap[p.id]?.handle.trim());
  }, [linkedMap]);

  const publicCount = activeStack.filter(
    (p) => linkedMap[p.id]?.visibility === 'Public',
  ).length;
  const lockedCount = activeStack.length - publicCount;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* Left: Platform Catalog + Active Editor */}
      <div className="xl:col-span-8 space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-subtle">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Social ID Integration Hub
              </h2>
              <p className="mt-0.5 text-sm text-[#475569]">
                Select from {SOCIAL_PLATFORMS.length} verified platforms and configure Public vs. Locked disclosure per handle.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-[#059669]">
              <span>{activeStack.length} Configured</span>
            </span>
          </div>

          {/* Search & Category Pills */}
          <div className="mt-5 space-y-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search social platforms"
                placeholder="Search 25 platforms (GitHub, Instagram, Peerlist, Substack...)"
                className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {PLATFORM_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-[#0B1220] bg-[#0B1220] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Platform Grid */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {filteredPlatforms.map((platform) => {
              const entry = linkedMap[platform.id];
              const isSelected = selectedPlatformId === platform.id;
              const isConfigured = Boolean(entry?.added && entry.handle.trim());

              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setSelectedPlatformId(platform.id)}
                  className={`group flex min-h-[58px] items-center justify-between rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-[#1D4ED8] bg-blue-50/50 ring-2 ring-[#1D4ED8]/15'
                      : isConfigured
                      ? 'border-emerald-200 bg-emerald-50/35 hover:border-emerald-300'
                      : 'border-[#E2E8F0] bg-white hover:border-slate-300 hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A]"
                      style={{ color: platform.accentHex }}
                    >
                      <PlatformIcon platformId={platform.id} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0F172A]">
                        {platform.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#475569]">
                        {isConfigured ? entry?.handle : platform.domainPrefix}
                      </p>
                    </div>
                  </div>
                  {isConfigured && (
                    <span
                      className={`ml-2 shrink-0 rounded-full p-1 ${
                        entry?.visibility === 'Locked'
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-emerald-100 text-[#059669]'
                      }`}
                      title={entry?.visibility}
                    >
                      {entry?.visibility === 'Locked' ? (
                        <Lock className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {filteredPlatforms.length === 0 && (
            <div className="mt-6 rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center">
              <p className="text-sm font-medium text-[#0F172A]">
                No platforms matched "{searchQuery}"
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Clear your search filter or switch to the All category.
              </p>
            </div>
          )}
        </div>

        {/* Selected Platform Handle & Selective Disclosure Config */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-subtle">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]"
                style={{ color: activePlatform.accentHex }}
              >
                <PlatformIcon platformId={activePlatform.id} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Configure {activePlatform.name}
                </h3>
                <p className="text-xs text-[#475569]">{activePlatform.category}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updatePlatformState(activePlatform.id, { visibility: 'Public' })
                }
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  activeEntry.visibility === 'Public'
                    ? 'border-emerald-300 bg-emerald-50 text-[#059669]'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Public</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updatePlatformState(activePlatform.id, { visibility: 'Locked' })
                }
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  activeEntry.visibility === 'Locked'
                    ? 'border-[#0B1220] bg-[#0B1220] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                }`}
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Locked</span>
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="social-handle-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Username or Profile URL
              </label>
              <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                <div className="flex min-h-[44px] flex-1 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 focus-within:border-[#1D4ED8] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1D4ED8]/15">
                  <span className="hidden sm:inline font-mono text-xs text-slate-400 select-none mr-1">
                    {activePlatform.domainPrefix}
                  </span>
                  <input
                    id="social-handle-input"
                    type="text"
                    value={activeEntry.handle}
                    onChange={(e) =>
                      updatePlatformState(activePlatform.id, { handle: e.target.value })
                    }
                    placeholder={activePlatform.inputHint}
                    className="w-full bg-transparent font-mono text-sm text-[#0F172A] focus:outline-none"
                  />
                </div>
                {activeEntry.handle.trim() && (
                  <button
                    type="button"
                    onClick={() =>
                      updatePlatformState(activePlatform.id, { handle: '', added: false })
                    }
                    className="min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#475569] hover:bg-slate-50"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#475569]">
                  Formatted Attestation Endpoint
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#059669]">
                  <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                  <span>{activeEntry.visibility} Mode</span>
                </span>
              </div>
              <p className="mt-1.5 break-all font-mono text-xs text-[#0F172A]">
                {activeEntry.visibility === 'Locked'
                  ? `slink.in/shield/${activePlatform.id} · [Handle Hidden via Selective Disclosure]`
                  : formatPlatformHandle(activePlatform, activeEntry.handle)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Live Social Stack Preview */}
      <div className="xl:col-span-4">
        <div className="sticky top-28 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-card space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Live Passport Stack
              </span>
              <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                Selected Social Node
              </h3>
            </div>
            <div className="text-right font-mono text-[11px] text-[#475569]">
              <div>{publicCount} Public</div>
              <div>{lockedCount} Locked</div>
            </div>
          </div>

          <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
            {activeStack.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-5 text-center text-xs text-[#475569]">
                Select any platform and enter a handle to preview your SLink Social Stack.
              </p>
            ) : (
              activeStack.map((platform) => {
                const entry = linkedMap[platform.id];
                const isLocked = entry?.visibility === 'Locked';
                return (
                  <div
                    key={platform.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E2E8F0]"
                        style={{ color: platform.accentHex }}
                      >
                        <PlatformIcon platformId={platform.id} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#0F172A]">
                          {platform.name}
                        </p>
                        <p className="truncate font-mono text-[11px] text-[#475569]">
                          {isLocked ? 'Protected by Selective Disclosure' : entry?.handle}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleVisibility(platform.id)}
                      aria-label={`Toggle ${platform.name} visibility`}
                      className={`inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                        isLocked
                          ? 'border-slate-300 bg-slate-200/70 text-[#0F172A]'
                          : 'border-emerald-200 bg-emerald-50 text-[#059669]'
                      }`}
                    >
                      {isLocked ? (
                        <>
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Locked</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          <span>Public</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-[#475569] flex items-start gap-2">
            <Shield className="h-4 w-4 shrink-0 text-[#059669] mt-0.5" aria-hidden="true" />
            <span>
              Locked handles verify cryptographic ownership without exposing usernames to scrapers.
            </span>
          </div>

          <ServiceClosedButton
            fullWidth
            size="lg"
            caption="Social ownership sync is locked while services are paused."
          />
        </div>
      </div>
    </div>
  );
};
