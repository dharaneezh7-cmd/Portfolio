import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const cards = [
  { label: 'React', detail: 'Component UI' },
  { label: 'TypeScript', detail: 'Type safety' },
  { label: 'Node.js', detail: 'API runtime' },
  { label: 'MongoDB', detail: 'Content store' },
  { label: 'GSAP', detail: 'Motion engine' },
  { label: 'Tailwind', detail: 'Visual system' },
];

const step = 360 / cards.length;

export function Interactive3DDemo() {
  const [active, setActive] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % cards.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [autoRotate]);

  return (
    <div className="overflow-hidden rounded-2xl bg-[#0f0f14] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.25em] text-orange-400">LIVE 3D RING</p>
          <p className="mt-1 text-sm text-slate-400">Six cards arranged in a rotating 3D ring.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((value) => !value)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
          >
            {autoRotate ? <Pause size={14} /> : <Play size={14} />}
            {autoRotate ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => setActive((value) => (value - 1 + cards.length) % cards.length)}
            aria-label="Previous card"
            className="rounded-lg border border-white/15 p-2 text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => setActive((value) => (value + 1) % cards.length)}
            aria-label="Next card"
            className="rounded-lg border border-white/15 p-2 text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        className="mt-6 flex h-[280px] items-center justify-center sm:h-[320px]"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative h-[150px] w-[130px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${-active * step}deg)`,
            transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {cards.map((card, index) => {
            const isActive = index === active;
            return (
              <div
                key={card.label}
                className={`absolute left-1/2 top-1/2 flex h-[150px] w-[130px] flex-col justify-between rounded-2xl border p-4 ${
                  isActive
                    ? 'border-orange-400/70 bg-[#1b1b22] shadow-[0_0_32px_rgba(249,115,22,0.2)]'
                    : 'border-white/10 bg-[#14141a]'
                }`}
                style={{
                  transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(160px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <span className="text-[10px] tracking-[0.2em] text-orange-400">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{card.label}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{card.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-2 w-full max-w-md rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-center">
        <p className="text-xs text-slate-400">
          Facing card: <span className="font-semibold text-orange-300">{cards[active].label}</span>
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          The production carousel adds GSAP scroll pinning, wheel input, and touch gestures on top of this idea.
        </p>
      </div>
    </div>
  );
}

export default Interactive3DDemo;
