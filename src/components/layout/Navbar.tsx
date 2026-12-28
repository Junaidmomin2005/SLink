import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SLinkLogo } from '../ui/SLinkLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/workspace', label: 'Workspace' },
  { to: '/b2b', label: 'B2B Clients' },
  { to: '/profile', label: 'Verified Profile' },
  { to: '/security', label: 'Security' },
  { to: '/pricing', label: 'Pricing' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  return (
    <div className="sticky top-0 z-50 w-full">
      <header className="border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            aria-label="SLink Home"
          >
            <SLinkLogo variant="dark" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0F172A] bg-slate-100/90'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/workspace"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B1220] px-4 py-2 text-sm font-semibold text-white shadow-subtle transition-colors hover:bg-[#111C30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span>Open Workspace</span>
              <ArrowUpRight className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
            >
              <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium ${
                        isActive
                          ? 'bg-slate-100 text-[#0F172A] font-semibold'
                          : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <Link
                  to="/workspace"
                  className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1220] px-4 text-sm font-semibold text-white"
                >
                  <span>Open Workspace</span>
                  <ArrowUpRight className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Permanent Status Bar attached directly below Navbar across every page & resolution */}
      <div
        role="status"
        aria-live="polite"
        className="w-full border-b border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-center"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
          </span>
          <p className="text-xs sm:text-[13px] font-bold tracking-tight text-[#B91C1C]">
            All services are temporarily closed
          </p>
        </div>
      </div>
    </div>
  );
};
