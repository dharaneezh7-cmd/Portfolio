import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const defaultLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Education', href: '/education' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Stocks', href: '/stocks' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);
  const { data } = usePortfolio();
  const location = useLocation();

  const baseLinks = (
    data?.sections && data.sections.length > 0
      ? data.sections
          .filter((s) => s.enabled !== false)
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
          .map((s) => ({ label: s.label, href: s.path || '/' }))
      : defaultLinks
  ).filter((l) => l.href);

  const customLinks = (data?.customPages || [])
    .filter((p) => p.enabled !== false && p.path)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map((p) => ({ label: p.navLabel || p.title, href: p.path }));

  const seen = new Set<string>();
  const links = [...baseLinks, ...customLinks].filter((l) => {
    const key = l.href.replace(/\/+$/, '') || '/';
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const preferred = ['/', '/about', '/projects', '/skills'];
  const orderedLinks = [
    ...preferred.flatMap((href) => {
      const found = links.find((link) => link.href === href);
      return found ? [found] : [];
    }),
    ...links.filter((link) => !preferred.includes(link.href)),
  ];

  const visibleLinks = orderedLinks.slice(0, 4);
  const moreLinks = orderedLinks.slice(4);
  const isAdminRoute = location.pathname.startsWith('/admin');
  const resumeUrl = data?.profile?.resumeUrl?.trim();

  useEffect(() => {
    setMoreOpen(false);
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isActivePath = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  const linkClass = (isActive: boolean) =>
    `text-[13px] font-medium transition-colors duration-200 hover:text-[#F2A15F] ${
      isActive ? 'text-[#F2A15F]' : 'text-slate-300'
    }`;

  const resumeButtonClass =
    'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#E87A24]/25 bg-[#E87A24]/10 px-3.5 py-2 text-xs font-semibold text-[#F7C79E] shadow-[0_0_24px_rgba(232,122,36,0.1)] transition hover:border-[#E87A24]/45 hover:bg-[#E87A24]/15 hover:text-white sm:text-sm';

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#0A0A0C]/75 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <Link
          to="/"
          className="inline-flex items-baseline text-lg font-extrabold tracking-tight text-[#E87A24] sm:text-xl"
        >
          DHARANEESH.
        </Link>

        {!isAdminRoute && (
          <div className="hidden items-center gap-5 lg:flex">
            {visibleLinks.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => linkClass(isActive)}
                end={item.href === '/'}
              >
                {item.label}
              </NavLink>
            ))}

            {moreLinks.length > 0 && (
              <div className="relative" ref={moreRef}>
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  className={`inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-200 hover:text-[#F2A15F] ${
                    moreLinks.some((l) => isActivePath(l.href)) ? 'text-[#F2A15F]' : 'text-slate-300'
                  }`}
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                >
                  More{' '}
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {moreOpen && (
                  <div className="absolute right-0 mt-3 min-w-[190px] rounded-xl border border-white/10 bg-[#111116]/95 p-2 shadow-xl backdrop-blur-xl">
                    {moreLinks.map((item) => (
                      <NavLink
                        key={item.href}
                        to={item.href}
                        onClick={() => setMoreOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/5 hover:text-[#F2A15F] ${
                            isActive ? 'bg-white/5 text-[#F2A15F]' : 'text-slate-300'
                          }`
                        }
                        end={item.href === '/'}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )}

            <span className="hidden h-4 w-px bg-white/10 lg:block" />
            <Link
              to="/contact"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-slate-300 transition hover:border-emerald-400/30 hover:text-white lg:inline-flex"
              aria-label="Open for roles"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
              OPEN FOR ROLES <span className="text-slate-600"></span>  
            </Link>
          </div>
        )}

        <div className="flex items-center gap-3">
          {!isAdminRoute ? (
            resumeUrl ? (
              <a
                href={resumeUrl}
                download
                target="_blank"
                rel="noreferrer"
                className={resumeButtonClass}
              >
                <FileText size={15} />
                Get Resume
              </a>
            ) : (
              <Link to="/contact" className={resumeButtonClass} title="Resume not uploaded yet">
                <FileText size={15} />
                Get Resume
              </Link>
            )
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/40 hover:text-[#F2A15F] sm:text-sm"
            >
              View Site
            </Link>
          )}

          {!isAdminRoute && (
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-200 transition hover:border-[#E87A24]/40 hover:text-[#F2A15F] lg:hidden"
              aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </nav>

      {isOpen && !isAdminRoute && (
        <div className="border-t border-white/[0.06] bg-[#0A0A0C] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {orderedLinks.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-[#F2A15F] ${
                    isActive ? 'text-[#F2A15F]' : 'text-slate-300'
                  }`
                }
                end={item.href === '/'}
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-slate-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              OPEN FOR ROLES <span className="text-slate-600">/</span>  
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
