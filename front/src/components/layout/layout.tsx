import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './footer';
import { usePortfolio } from '../../context/PortfolioContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const MainLayout = () => {
  const { data, loading, error, refresh } = usePortfolio();

  if (loading && !data) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0A0C] px-6 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 82%)',
          }}
        />
        <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[#E87A24]/[0.12] blur-[140px]" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="text-2xl font-extrabold tracking-tight text-[#E87A24]">
            DHARANEESH.
          </span>
          <div className="mt-6 h-10 w-10 animate-spin rounded-full border-2 border-[#E87A24]/25 border-t-[#E87A24]" />
          <p className="mt-5 text-sm font-medium text-slate-200">
            Loading portfolio from backend...
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Please wait while the server wakes up (up to 1 minute).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-layout min-h-screen overflow-x-hidden bg-[#0A0A0C] text-white">
      <ScrollToTop />
      <Navbar />
      <main className="pt-16 sm:pt-20">
        {error && (
          <div className="border-b border-[#E87A24]/25 bg-[#E87A24]/10 px-4 py-2.5 text-xs text-[#F7C79E] sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <AlertTriangle size={14} className="shrink-0 text-[#E87A24]" />
                Unable to connect to backend — here is the sample data.
              </span>
              <button
                type="button"
                onClick={() => refresh()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E87A24]/35 bg-[#E87A24]/15 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#E87A24]/25"
              >
                <RefreshCw size={12} />
                Retry
              </button>
            </div>
          </div>
        )}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
