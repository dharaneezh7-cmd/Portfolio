import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { featureDemos } from './featureDemos';

export function FeatureSamplePage() {
  const { slug = '' } = useParams();
  const { data, loading } = usePortfolio();

  const currentPath = `/features/${slug}`;

  const feature = useMemo(() => {
    const items = data?.customPageItems || [];
    return items.find((item) => {
      if (item.isEnabled === false) return false;
      return (item.link || '').replace(/\/+$/, '') === currentPath.replace(/\/+$/, '');
    });
  }, [data?.customPageItems, currentPath]);

  const otherSamples = useMemo(() => {
    const items = data?.customPageItems || [];
    return items
      .filter((item) => {
        if (item.isEnabled === false) return false;
        const link = (item.link || '').replace(/\/+$/, '');
        return link.startsWith('/features/') && link !== currentPath.replace(/\/+$/, '');
      })
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [data?.customPageItems, currentPath]);

  const demo = featureDemos[slug];

  if (loading && !data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#0b0b0f] text-slate-400">
        Loading sample...
      </div>
    );
  }

  if (!feature || !demo) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#0b0b0f] px-6 text-center">
        <p className="text-xs tracking-[0.3em] text-orange-400">SAMPLE NOT FOUND</p>
        <h1 className="mt-3 text-3xl font-bold text-white">This sample does not exist</h1>
        <p className="mt-3 max-w-md text-sm text-slate-400">
          The feature may be disabled or the link may be out of date. Go back to the Features page to see every
          available sample.
        </p>
        <Link
          to="/features"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-[#0b0b0f] transition hover:bg-orange-400"
        >
          <ArrowLeft size={15} /> Back to Features
        </Link>
      </div>
    );
  }

  const { Demo, highlights, note } = demo;
  const meta = feature.meta || [];

  return (
    <div className="relative min-h-screen bg-[#0b0b0f] pb-20 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28">
        <Link
          to="/features"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-orange-300"
        >
          <ArrowLeft size={14} /> All features
        </Link>

        <header className="mt-6 max-w-3xl">
          <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-[10px] tracking-[0.25em] text-orange-300">
            {(feature.footer || 'FEATURE SAMPLE').toUpperCase()} · SAMPLE
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">{feature.title}</h1>
          {feature.subtitle && <p className="mt-3 text-base font-medium text-orange-300 sm:text-lg">{feature.subtitle}</p>}
          {feature.description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">{feature.description}</p>
          )}
          {meta.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {meta.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c11] shadow-[0_0_60px_rgba(0,0,0,0.35)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
            <span className="text-[10px] tracking-[0.25em] text-orange-400">LIVE SAMPLE</span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300">
              Interactive
            </span>
          </div>
          <div className="p-3 sm:p-5">
            <Demo />
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
            <p className="text-xs tracking-[0.25em] text-orange-400">WHAT THIS SAMPLE SHOWS</p>
            <ul className="mt-4 space-y-3">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6">
            <p className="text-xs tracking-[0.25em] text-orange-400">GOOD TO KNOW</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{note}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
              >
                <ArrowLeft size={14} /> Back to all features
              </Link>
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-2 rounded-lg border border-orange-400/60 px-4 py-2 text-xs font-semibold text-orange-300 transition hover:bg-orange-400 hover:text-[#0b0b0f]"
              >
                Open admin
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>
        </div>

        {otherSamples.length > 0 && (
          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs tracking-[0.25em] text-orange-400">KEEP EXPLORING</p>
                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">Other feature samples</h2>
              </div>
              <Link to="/features" className="text-xs text-slate-400 transition hover:text-orange-300">
                View all →
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherSamples.map((item) => (
                <Link
                  key={item._id || item.link}
                  to={item.link || '/features'}
                  className="group rounded-xl border border-white/10 bg-[#0f0f14] p-4 transition hover:border-orange-400/40 hover:bg-[#14141a]"
                >
                  <p className="text-[10px] tracking-wider text-orange-400">{item.footer || 'SAMPLE'}</p>
                  <p className="mt-1.5 text-sm font-semibold text-white group-hover:text-orange-200">{item.title}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500">{item.subtitle}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default FeatureSamplePage;
