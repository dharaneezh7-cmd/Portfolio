import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface GridCardItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  meta?: string[];
  footer?: string;
  link?: string;
  secondaryLink?: string;
  secondaryLabel?: string;
  linkLabel?: string;
  featured?: boolean;
  icon?: ReactNode;
}

interface GridShowcaseProps {
  items: GridCardItem[];
  sectionLabel: string;
  heading: string;
  accent?: string;
  subheading?: string;
  columns?: 2 | 3;
  enableFilter?: boolean;
  fullHeight?: boolean;
  loading?: boolean;
  loadingText?: string;
  error?: string | null;
}

export function GridShowcase({
  items,
  sectionLabel,
  heading,
  accent,
  subheading,
  columns = 3,
  enableFilter = false,
  fullHeight = true,
  loading = false,
  loadingText = 'Loading content...',
}: GridShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    if (!enableFilter) return [];
    const unique = Array.from(
      new Set(items.map((item) => item.subtitle?.trim()).filter(Boolean) as string[])
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [enableFilter, items]);

  const filteredItems = useMemo(() => {
    if (!enableFilter || selectedCategory === 'All') return items;
    return items.filter((item) => item.subtitle?.trim() === selectedCategory);
  }, [enableFilter, items, selectedCategory]);

  const gridColsClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div
      className={`relative overflow-hidden bg-[#0A0A0C] text-white ${
        fullHeight ? 'min-h-[calc(100vh-5rem)]' : ''
      }`}
    >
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

      <div className="pointer-events-none absolute -left-36 top-20 h-[460px] w-[460px] rounded-full bg-[#E87A24]/[0.12] blur-[150px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[480px] w-[480px] rounded-full bg-[#E87A24]/[0.1] blur-[170px]" />

      <section
        className={`relative z-10 mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 ${
          fullHeight ? 'pb-20' : 'pb-10'
        }`}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col gap-6 border-b border-white/[0.07] pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.32em] text-[#E87A24]">
              {sectionLabel}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              {heading}{' '}
              {accent && <span className="text-[#E87A24]">{accent}</span>}
            </h1>
            {subheading && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {subheading}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-[#E87A24]/60 bg-[#E87A24]/15 text-[#F7C79E]'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
            {filteredItems.length > 0 && (
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-slate-400">
                {String(filteredItems.length).padStart(2, '0')} ITEMS
              </span>
            )}
          </div>
        </motion.div>

        {loading && !items.length && (
          <div className="mt-8 text-sm text-slate-400">{loadingText}</div>
        )}

        <div className={`mt-8 grid gap-5 ${gridColsClass}`}>
          {filteredItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35), ease: 'easeOut' }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition duration-300 ${
                item.featured
                  ? 'border-[#E87A24]/35 bg-white/[0.04] shadow-[0_0_40px_rgba(232,122,36,0.08)]'
                  : 'border-white/[0.08] bg-white/[0.025] hover:border-[#E87A24]/40 hover:bg-white/[0.04] hover:shadow-[0_0_35px_rgba(232,122,36,0.08)]'
              }`}
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#E87A24]/10 opacity-0 blur-2xl transition duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#E87A24]">
                    {item.footer || String(index + 1).padStart(2, '0')}
                  </span>
                  {item.icon ? (
                    <span className="text-[#E87A24]/80">{item.icon}</span>
                  ) : (
                    <span className="text-[10px] font-medium tracking-widest text-slate-500">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-lg font-bold tracking-tight text-white transition group-hover:text-[#FFF3E6] sm:text-xl">
                  {item.title}
                </h2>

                {item.subtitle && (
                  <p className="mt-1 text-xs font-semibold tracking-wide text-[#F2A15F]">
                    {item.subtitle}
                  </p>
                )}

                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                )}
              </div>

              {(item.meta?.length || item.link || item.secondaryLink) && (
                <div className="relative mt-6 border-t border-white/[0.07] pt-4">
                  {item.meta && item.meta.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.meta.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {(item.link || item.secondaryLink) && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {item.link && (
                        <a
                          href={item.link}
                          target={item.link.startsWith('http') ? '_blank' : undefined}
                          rel={item.link.startsWith('http') ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#E87A24] px-3 py-1.5 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#F28C3C]"
                        >
                          {item.linkLabel || 'View'} <ArrowUpRight size={14} />
                        </a>
                      )}
                      {item.secondaryLink && (
                        <a
                          href={item.secondaryLink}
                          target={item.secondaryLink.startsWith('http') ? '_blank' : undefined}
                          rel={item.secondaryLink.startsWith('http') ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/40 hover:text-[#F7C79E]"
                        >
                          {item.secondaryLabel || 'Source'} <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default GridShowcase;
