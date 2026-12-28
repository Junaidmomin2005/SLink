import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';
import { SLinkLogo } from '../ui/SLinkLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <SLinkLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Cryptographic digital identity, UAN employment verification, and selective-disclosure social ownership infrastructure for India and global remote hiring.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#FECACA]/25 bg-[#FEF2F2]/10 px-3 py-1.5 text-xs font-semibold text-red-300">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" aria-hidden="true" />
              <span>Service Notice: All services are temporarily closed</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/workspace" className="text-slate-400 hover:text-white transition-colors">
                  Verification Workspace
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-slate-400 hover:text-white transition-colors">
                  Verified Profile
                </Link>
              </li>
              <li>
                <Link to="/@name_surname" className="text-slate-400 hover:text-white transition-colors">
                  slink.in/@name_surname
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-slate-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Enterprise
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/b2b?segment=business" className="text-slate-400 hover:text-white transition-colors">
                  Company Screening
                </Link>
              </li>
              <li>
                <Link to="/b2b?segment=bureau" className="text-slate-400 hover:text-white transition-colors">
                  Marriage Bureaus
                </Link>
              </li>
              <li>
                <Link to="/security" className="text-slate-400 hover:text-white transition-colors">
                  System Architecture
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Compliance &amp; Privacy
            </h3>
            <div className="rounded-xl border border-white/10 bg-[#111C30] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>DPDP Act Aligned Consent</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Lock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>Zero-Storage Memory Purge</span>
              </div>
              <p className="font-mono text-[11px] leading-relaxed text-slate-400">
                Raw identity documents and biometric frames are never written to persistent storage.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SLink Trust Infrastructure Pvt. Ltd. (slink.in). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/security" className="hover:text-white transition-colors">
              Privacy &amp; DPDP Notice
            </Link>
            <Link to="/security" className="hover:text-white transition-colors">
              Cryptographic Disclosure Policy
            </Link>
            <span className="font-mono text-slate-500">v2.4 · IN-WEST</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
