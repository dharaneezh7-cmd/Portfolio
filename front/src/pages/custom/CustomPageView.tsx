import { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';
import { StockTickerGrid } from '../../components/stocks/StockTickerGrid';
import { OwnedStocksPanel } from '../../components/stocks/OwnedStocksPanel';

export function CustomPageView() {
  const { pathname } = useLocation();
  const { data, loading, error } = usePortfolio();

  const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const page = useMemo(() => {
    const pages = data?.customPages || [];
    return pages.find(
      (p) => (p.path || '').replace(/\/+$/, '') === normalizedPath && p.enabled !== false
    );
  }, [data?.customPages, normalizedPath]);

  const items = useMemo<GridCardItem[]>(() => {
    if (!page) return [];
    const all = data?.customPageItems || [];
    return all
      .filter((it) => {
        if (it.isEnabled === false) return false;
        if (it.page && page._id) return it.page === page._id;
        if (it.pagePath) {
          return it.pagePath.replace(/\/+$/, '') === (page.path || '').replace(/\/+$/, '');
        }
        return false;
      })
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
      .map((it, i) => ({
        id: it._id || `${page._id}-${i}`,
        title: it.title,
        subtitle: it.subtitle,
        description: it.description,
        meta: it.meta || [],
        footer: it.footer,
        link: it.link,
      }));
  }, [data?.customPageItems, page]);

  if (loading && !data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#0A0A0C] text-slate-400">
        Loading page...
      </div>
    );
  }

  if (!page) {
    return (
      <div className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center overflow-hidden bg-[#0A0A0C] px-6 text-center text-white">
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
        <div className="relative z-10 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#E87A24]">404</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">Page not found</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#E87A24] px-5 py-2.5 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#F28C3C]"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const isInvestmentPage = normalizedPath === '/investment';

  const fallbackItems: GridCardItem[] = items.length
    ? items
    : isInvestmentPage
      ? []
      : [
          {
            id: 'empty-1',
            title: page.title,
            subtitle: page.subheading || 'Overview',
            description: 'Content coming soon.',
            meta: [],
            footer: 'SECTION',
          },
        ];

  return (
    <div className="bg-[#0A0A0C]">
      <GridShowcase
        items={fallbackItems}
        sectionLabel={page.sectionLabel || page.navLabel || 'PORTFOLIO'}
        heading={page.heading || page.title}
        accent={page.accent}
        subheading={page.subheading}
        columns={3}
        fullHeight={!isInvestmentPage}
        error={error}
      />

      {isInvestmentPage && (
        <section className="relative z-10 mx-auto max-w-7xl space-y-12 px-4 pb-20 sm:px-6">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8">
            <OwnedStocksPanel readOnly />
          </div>

          <StockTickerGrid
            title="Live NSE Stock Watchlist"
            subtitle="Paginated live NSE equity prices pushed from the backend."
          />
        </section>
      )}
    </div>
  );
}
