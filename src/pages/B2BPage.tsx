import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageShell } from '../components/layout/PageShell';
import { MarriageBureauPortal } from '../components/b2b/MarriageBureauPortal';
import { BusinessScreeningPortal } from '../components/b2b/BusinessScreeningPortal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type B2BSegment = 'business' | 'bureau';

export const B2BPage: React.FC = () => {
  useDocumentTitle('B2B Clients Portal — SLink');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('segment');
  const [segment, setSegment] = useState<B2BSegment>(
    initialParam === 'bureau' ? 'bureau' : 'business',
  );

  useEffect(() => {
    const param = searchParams.get('segment');
    if (param === 'bureau' || param === 'business') {
      setSegment(param);
    }
  }, [searchParams]);

  const handleSegmentChange = (next: B2BSegment) => {
    setSegment(next);
    setSearchParams({ segment: next });
  };

  return (
    <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] py-8 sm:py-12">
      <PageShell className="space-y-8">
        {/* Enterprise Header + Segmented Switcher */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-subtle">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                SLink Enterprise &amp; Partner Portal
              </span>
              <h1 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                {segment === 'business'
                  ? 'Anti-Proxy Hiring & Pre-Interview Screening'
                  : 'Verified Matrimonial Trust Certificates'}
              </h1>
              <p className="text-sm leading-relaxed text-[#475569]">
                {segment === 'business'
                  ? 'Eliminate proxy technical interviews and fabricated employment timelines before your engineering team invests panel hours.'
                  : 'Empower boutique matchmaking bureaus and families with tamper-evident Identity, UAN Employment, and Social Authenticity reports.'}
              </p>
            </div>

            {/* Prominent Segmented Product Switcher */}
            <div
              role="tablist"
              aria-label="B2B Product Segment"
              className="grid grid-cols-1 gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 sm:grid-cols-2 lg:shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={segment === 'business'}
                onClick={() => handleSegmentChange('business')}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  segment === 'business'
                    ? 'bg-[#0B1220] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Building2
                  className={`h-4 w-4 shrink-0 ${
                    segment === 'business' ? 'text-[#10B981]' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>Company / Business Verification</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={segment === 'bureau'}
                onClick={() => handleSegmentChange('bureau')}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  segment === 'bureau'
                    ? 'bg-[#0B1220] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <HeartHandshake
                  className={`h-4 w-4 shrink-0 ${
                    segment === 'bureau' ? 'text-[#10B981]' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>Marriage Bureau Verification</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active B2B Product View */}
        <motion.div
          key={segment}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {segment === 'business' ? (
            <BusinessScreeningPortal />
          ) : (
            <MarriageBureauPortal />
          )}
        </motion.div>
      </PageShell>
    </div>
  );
};
