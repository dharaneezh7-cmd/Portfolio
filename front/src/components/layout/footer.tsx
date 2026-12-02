import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';

export function Footer() {
  const { data } = usePortfolio();
  const name = data?.profile?.name || 'Dharaneesh';
  const featuresPage = data?.customPages?.find(
    (page) => page.path === '/features' && page.enabled !== false
  );

  return (
    <footer className="border-t border-white/[0.06] bg-[#0A0A0C] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-xs text-slate-400 sm:flex-row sm:text-left sm:text-sm">
        <p>
          © {new Date().getFullYear()} {name}. Built with React, TypeScript &amp; MERN.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end">
          {featuresPage && (
            <Link to="/features" className="transition-colors hover:text-[#F2A15F]">
              {featuresPage.navLabel || 'Features'}
            </Link>
          )}
          <Link to="/admin/login" className="transition-colors hover:text-[#F2A15F]">
            Admin
          </Link>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition-colors hover:text-[#F2A15F]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
