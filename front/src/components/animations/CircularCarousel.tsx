import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

export interface CircularItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  meta?: string[];
  footer?: string;
  link?: string;
}

interface Props {
  items: CircularItem[];
  sectionLabel?: string;
  heading?: string;
  accent?: string;
  subheading?: string;
}

export const CircularCarousel: React.FC<Props> = ({
  items,
  sectionLabel,
  heading,
  accent,
  subheading,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const interactiveAreaRef = useRef<HTMLDivElement | null>(null);
  const wheelAccumRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(360);
  const [isHovered, setIsHovered] = useState(false);

  const count = items.length;
  const step = count > 0 ? 360 / count : 0;

  const cards = useMemo(() => items.map((item, i) => ({ ...item, angle: i * step })), [items, step]);

  useLayoutEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isSmall = w < 640;
      const cardWidth = w < 380 ? Math.max(200, w - 56) : w < 640 ? Math.min(250, w - 64) : 300;
      const gap = isSmall ? 14 : 36;

      let base = 380;
      if (isSmall) base = Math.max(120, Math.min(190, w * 0.3));
      else if (w < 1024) base = 300;
      if (h < 700 && w < 1024) base = Math.max(110, base - 20);

      if (count > 1) {
        const angle = Math.PI / count;
        const minNoOverlap = (cardWidth + gap) / (2 * Math.sin(angle));
        const maxRadius = isSmall ? Math.max(130, Math.min(220, w * 0.34)) : w < 1024 ? 560 : 700;
        // On small screens prioritize visibility/fit over perfect non-overlap
        const target = isSmall ? Math.min(minNoOverlap, maxRadius) : Math.max(base, Math.min(minNoOverlap, maxRadius));
        setRadius(Math.max(isSmall ? 110 : base, target));
      } else {
        setRadius(base);
      }
    };

    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [count]);

  useEffect(() => {
    if (!trackRef.current || count === 0) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rotation = -activeIndex * step;
    gsap.to(trackRef.current, {
      rotateY: rotation,
      duration: reduceMotion ? 0 : 0.6,
      ease: 'power2.out',
      overwrite: true,
    });
  }, [activeIndex, step, count]);

  useEffect(() => {
    // clamp index if items change
    setActiveIndex((idx) => Math.min(Math.max(idx, 0), Math.max(count - 1, 0)));
  }, [count]);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    const el = interactiveAreaRef.current;
    if (!el) return;

    const onWheelNative = (e: WheelEvent) => {
      if (!isHoveredRef.current || count <= 1) return;

      // Control carousel only while hovered over the common area; prevent page vertical scroll.
      e.preventDefault();
      e.stopPropagation();

      const now = Date.now();
      if (now - lastWheelTimeRef.current > 220) {
        wheelAccumRef.current = 0;
      }
      lastWheelTimeRef.current = now;

      wheelAccumRef.current += e.deltaY;
      const threshold = 60;

      if (Math.abs(wheelAccumRef.current) < threshold) return;

      const direction = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;

      setActiveIndex((prev) => {
        const next = prev + direction;
        return Math.min(Math.max(next, 0), count - 1);
      });
    };

    let touchStartX = 0;
    let touchStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (count <= 1 || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (count <= 1 || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      // If horizontal swipe intent, prevent page scroll jitter while interacting
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
        e.preventDefault();
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (count <= 1) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      if (Math.abs(dx) < 35 || Math.abs(dx) <= Math.abs(dy)) return;
      // Swipe left => next, swipe right => previous
      const direction = dx < 0 ? 1 : -1;
      setActiveIndex((prev) => Math.min(Math.max(prev + direction, 0), count - 1));
    };

    el.addEventListener('wheel', onWheelNative, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('wheel', onWheelNative);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [count]);

  if (count === 0) {
    return (
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center text-slate-400">No information available yet.</div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0b0b0f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.12),transparent_35%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.04),transparent_30%)]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16">
        <div className="mb-6 text-center sm:mb-8">
          {sectionLabel && (
            <span className="text-[11px] tracking-[0.28em] text-orange-400/90 sm:text-xs sm:tracking-[0.35em]">{sectionLabel}</span>
          )}
          {heading && (
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl md:text-5xl">
              {heading} {accent ? <span className="text-orange-400">{accent}</span> : null}
            </h2>
          )}
          {subheading && <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">{subheading}</p>}
        </div>

        <div
          ref={interactiveAreaRef}
          className="flex flex-1 flex-col items-center justify-center gap-8 lg:flex-row lg:gap-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => { setIsHovered(false); isHoveredRef.current = false; }}
        >
          <div
            className="relative z-0 h-[380px] w-full max-w-[min(94vw,700px)] overflow-visible rounded-2xl sm:h-[480px] md:h-[520px] lg:flex-[1.1] lg:-translate-x-8 xl:-translate-x-12"
            style={{ perspective: '1200px', perspectiveOrigin: '50% 50%', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-center px-3"
              aria-hidden="true"
            >
              <div className={`rounded-full border px-3 py-1 text-[11px] text-center transition-colors ${isHovered ? 'border-orange-400/50 bg-orange-500/10 text-orange-200' : 'border-white/10 bg-black/30 text-slate-400'}`}>
                {isHovered ? 'Scroll to rotate cards' : 'Swipe / hover & scroll to rotate cards'}
              </div>
            </div>

            <div
              ref={trackRef}
              className="absolute left-1/2 top-1/2 h-full w-full"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'translate(-50%, -50%) rotateY(0deg)',
                willChange: 'transform',
              }}
            >
              {cards.map((card, i) => {
                const isActive = i === activeIndex;
                return (
                  <article
                    key={card.id || i}
                    className={`absolute left-1/2 top-1/2 w-[min(240px,78vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-3.5 transition-[opacity,box-shadow,border-color,background-color,filter] duration-500 sm:w-[300px] sm:p-6 ${
                      isActive
                        ? 'z-20 border-orange-400/70 bg-[#17171d] shadow-[0_0_40px_rgba(249,115,22,0.2)] opacity-100'
                        : 'z-0 border-white/15 bg-[#121218] opacity-80 sm:opacity-90'
                    }`}
                    style={{
                      transform: `rotateY(${card.angle}deg) translateZ(${radius}px)`,
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      WebkitFontSmoothing: 'antialiased',
                    }}
                  >
                    <div className="mb-2.5 flex items-center justify-between sm:mb-3">
                      <span className="text-xs font-semibold tracking-widest text-orange-400">
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                      {card.footer && <span className="text-[11px] text-slate-300 sm:text-xs">{card.footer}</span>}
                    </div>
                    <h3 className="text-[15px] font-semibold leading-snug text-white sm:text-xl">{card.title}</h3>
                    {card.subtitle && <p className="mt-1 text-[13px] font-medium text-orange-300 sm:text-sm">{card.subtitle}</p>}
                    {card.description && (
                      <p className="mt-2.5 line-clamp-4 text-[13px] leading-relaxed text-slate-200 sm:mt-3 sm:line-clamp-none sm:text-sm">{card.description}</p>
                    )}
                    {card.meta && card.meta.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                        {card.meta.slice(0, 4).map((m) => (
                          <span
                            key={m}
                            className="max-w-full break-words rounded-full border border-white/15 bg-black/30 px-2 py-0.5 text-[10px] text-slate-200 sm:px-2.5 sm:py-1 sm:text-[11px]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center">
              <div className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5 text-xs text-slate-300">
                {activeIndex + 1} / {count}
              </div>
            </div>
          </div>

          <div className="relative z-20 w-full max-w-xl rounded-2xl border border-white/10 bg-[#14141a] p-5 sm:p-8 lg:flex-[0.9]">
            <span className="text-xs tracking-[0.25em] text-orange-400 sm:tracking-[0.3em]">IN FOCUS</span>
            <h3 className="mt-3 text-xl font-semibold text-white sm:text-3xl">
              {items[activeIndex]?.title}
            </h3>
            {items[activeIndex]?.subtitle && (
              <p className="mt-2 text-sm font-medium text-orange-300 sm:text-base">{items[activeIndex].subtitle}</p>
            )}
            {items[activeIndex]?.description && (
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">{items[activeIndex].description}</p>
            )}
            {items[activeIndex]?.meta && items[activeIndex]!.meta!.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {items[activeIndex]!.meta!.map((m) => (
                  <span
                    key={m}
                    className="max-w-full break-words rounded-md border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs text-orange-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}
            {items[activeIndex]?.link && (
              <Link
                to={items[activeIndex]!.link!}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-[#0b0b0f] transition hover:bg-orange-400"
              >
                Open live sample
                <ArrowUpRight size={16} />
              </Link>
            )}
            <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10 sm:mt-8">
              <div
                className="h-full rounded-full bg-orange-400 transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 sm:hidden">
              <button
                type="button"
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                disabled={activeIndex === 0}
                className="rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200 disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-xs text-slate-400">{activeIndex + 1} / {count}</span>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => Math.min(count - 1, i + 1))}
                disabled={activeIndex === count - 1}
                className="rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CircularCarousel;
