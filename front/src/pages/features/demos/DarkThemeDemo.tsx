const palette = [
  { name: 'Base', hex: '#0B0B0F', className: 'bg-[#0b0b0f]' },
  { name: 'Surface', hex: '#14141A', className: 'bg-[#14141a]' },
  { name: 'Card', hex: '#1B1B22', className: 'bg-[#1b1b22]' },
  { name: 'Accent', hex: '#F97316', className: 'bg-orange-500' },
  { name: 'Text', hex: '#F8FAFC', className: 'bg-slate-50' },
  { name: 'Muted', hex: '#94A3B8', className: 'bg-slate-400' },
];

export function DarkThemeDemo() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
          <p className="text-xs tracking-[0.25em] text-orange-400">COLOUR PALETTE</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {palette.map((colour) => (
              <div key={colour.name} className="overflow-hidden rounded-xl border border-white/10">
                <div className={`h-16 ${colour.className}`} />
                <div className="bg-[#121218] px-3 py-2">
                  <p className="text-xs font-medium text-white">{colour.name}</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{colour.hex}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-4">
            <p className="text-[10px] tracking-wider text-slate-500">ACCENT USAGE</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-orange-400/30 bg-orange-400/10 px-2.5 py-1 text-[10px] text-orange-300">
                Active state
              </span>
              <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-semibold text-[#0b0b0f]">
                Primary action
              </span>
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-slate-300">
                Neutral badge
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6">
          <p className="text-xs tracking-[0.25em] text-orange-400">TYPOGRAPHY</p>
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-[10px] text-slate-500">DISPLAY / 48PX</p>
              <p className="text-3xl font-bold leading-tight text-white">Build with intent.</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">HEADING / 24PX</p>
              <p className="text-xl font-semibold text-white">A clear visual hierarchy</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">BODY / 16PX</p>
              <p className="text-sm leading-relaxed text-slate-400">
                Type, spacing, and contrast work together so content stays readable on every screen.
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">MONO / 12PX</p>
              <p className="text-xs text-orange-300">GET /api/portfolio → 200 OK</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
        <p className="text-xs tracking-[0.25em] text-orange-400">COMPONENT SAMPLES</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#14141a] p-4">
            <p className="text-xs font-semibold text-white">Buttons</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-lg bg-orange-500 px-3 py-2 text-[11px] font-semibold text-[#0b0b0f]">
                Primary
              </span>
              <span className="rounded-lg border border-orange-400/60 px-3 py-2 text-[11px] font-semibold text-orange-300">
                Secondary
              </span>
              <span className="rounded-lg border border-white/15 px-3 py-2 text-[11px] text-slate-300">
                Ghost
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#14141a] p-4">
            <p className="text-xs font-semibold text-white">Card surfaces</p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              Layered backgrounds separate content without heavy shadows.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-7 w-7 rounded-md border border-white/10 bg-[#0b0b0f]" />
              <span className="h-7 w-7 rounded-md border border-white/10 bg-[#14141a]" />
              <span className="h-7 w-7 rounded-md border border-white/10 bg-[#1b1b22]" />
              <span className="h-7 w-7 rounded-md border border-orange-400/40 bg-orange-400/10" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#14141a] p-4">
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-orange-500/20 blur-2xl" />
            <p className="relative text-xs font-semibold text-white">Accent glow</p>
            <p className="relative mt-2 text-[11px] leading-relaxed text-slate-400">
              A restrained glow draws focus to the most important card or call to action.
            </p>
            <span className="relative mt-3 inline-block rounded border border-orange-400/30 bg-orange-400/10 px-2 py-1 text-[10px] text-orange-300">
              Focus state
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DarkThemeDemo;
