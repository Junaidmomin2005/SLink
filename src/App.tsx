import React, { Suspense, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useParams,
  Navigate,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

const HomePage = React.lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const WorkspacePage = React.lazy(() =>
  import('./pages/WorkspacePage').then((m) => ({ default: m.WorkspacePage })),
);
const B2BPage = React.lazy(() =>
  import('./pages/B2BPage').then((m) => ({ default: m.B2BPage })),
);
const ProfilePage = React.lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const SecurityPage = React.lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage })),
);
const PricingPage = React.lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })),
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const RouteSkeleton: React.FC = () => (
  <div className="min-h-[70vh] bg-[#F8FAFC] px-4 py-12 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-6 animate-pulse">
      <div className="h-10 w-64 rounded-xl bg-slate-200" />
      <div className="h-44 w-full rounded-2xl bg-slate-200/80" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="h-40 rounded-2xl bg-slate-200/70" />
        <div className="h-40 rounded-2xl bg-slate-200/70" />
        <div className="h-40 rounded-2xl bg-slate-200/70" />
      </div>
    </div>
  </div>
);

const HandleRouteDispatcher: React.FC = () => {
  const { handle } = useParams<{ handle: string }>();
  if (handle && handle.startsWith('@')) {
    return <ProfilePage />;
  }
  return <Navigate to="/" replace />;
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-[#0F172A] overflow-x-hidden">
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<RouteSkeleton />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/workspace" element={<WorkspacePage />} />
                <Route path="/b2b" element={<B2BPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/passport" element={<Navigate to="/profile" replace />} />
                <Route path="/@name_surname" element={<ProfilePage />} />
                <Route path="/security" element={<SecurityPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/:handle" element={<HandleRouteDispatcher />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
