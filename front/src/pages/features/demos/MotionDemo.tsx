import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

const frames = [
  { title: 'Reveal', detail: 'Fade + rise into place', accent: 'from-orange-500/25' },
  { title: 'Rotate', detail: 'Depth without distraction', accent: 'from-sky-500/20' },
  { title: 'Settle', detail: 'Short, purposeful easing', accent: 'from-emerald-500/20' },
];

export function MotionDemo() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % frames.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing, reduced]);

  const motionOn = playing && !reduced;
  const transitionClass = reduced ? '' : 'transition-all duration-700 ease-out';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0f0f14] p-4">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${motionOn ? 'bg-emerald-400' : 'bg-amber-400'}`}
          />
          <p className="text-xs text-slate-300">
            {reduced
              ? 'Reduced motion detected — auto-play is paused.'
              : playing
                ? 'Motion running'
                : 'Motion paused'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            disabled={reduced}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => setActive((value) => (value + 1) % frames.length)}
            className="rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
          >
            Next frame
          </button>
          <button
            type="button"
            onClick={() => {
              setActive(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
          >
            <RotateCcw size={13} /> Replay
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0f] p-5 sm:p-8">
        <div
          className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl ${
            motionOn ? 'animate-pulse' : ''
          }`}
        />
        <div className="relative flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-48 w-full max-w-sm items-center justify-center rounded-xl border border-white/10 bg-[#0f0f14]">
            <div
              className={`flex h-28 w-40 flex-col items-center justify-center rounded-xl border border-orange-400/40 bg-gradient-to-br ${frames[active].accent} to-transparent p-4 text-center ${transitionClass} ${
                active === 1 ? 'rotate-3 scale-105' : active === 2 ? '-rotate-2 scale-100' : 'rotate-0 scale-95'
              }`}
            >
              <Sparkles size={18} className="text-orange-300" />
              <p className="mt-2 text-sm font-semibold text-white">{frames[active].title}</p>
              <p className="mt-1 text-[10px] text-slate-400">{frames[active].detail}</p>
            </div>
          </div>

          <div className="w-full space-y-2">
            {frames.map((frame, index) => (
              <button
                key={frame.title}
                type="button"
                onClick={() => setActive(index)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${transitionClass} ${
                  index === active
                    ? 'border-orange-400/50 bg-orange-400/10'
                    : 'border-white/10 bg-[#121218] hover:border-white/25'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${index === active ? 'bg-orange-400' : 'bg-slate-600'}`}
                />
                <span className="flex-1">
                  <span className="block text-sm font-medium text-white">{frame.title}</span>
                  <span className="block text-[11px] text-slate-400">{frame.detail}</span>
                </span>
                <span className="text-[10px] text-slate-500">0{index + 1}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full bg-orange-400 ${reduced ? '' : 'transition-all duration-300'}`}
            style={{ width: `${((active + 1) / frames.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
          <p className="text-xs font-semibold text-white">Purposeful timing</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Animations stay between 300–700 ms so they feel responsive rather than decorative.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
          <p className="text-xs font-semibold text-white">Reduced-motion aware</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            The same media query used by the portfolio carousel disables auto-play and long transitions here.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
          <p className="text-xs font-semibold text-white">Works with input</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Buttons and cards remain fully usable even when all motion is turned off.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MotionDemo;
