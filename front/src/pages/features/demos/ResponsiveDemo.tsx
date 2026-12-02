import { useEffect, useState } from 'react';
import { Menu, Monitor, Smartphone, Tablet } from 'lucide-react';

type ViewMode = 'desktop' | 'tablet' | 'mobile';

const views: Array<{ id: ViewMode; label: string; width: string; icon: typeof Monitor }> = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: '720px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: '380px', icon: Smartphone },
];

export function ResponsiveDemo() {
  const [view, setView] = useState<ViewMode>('desktop');
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeView = views.find((item) => item.id === view) ?? views[0];
  const columns = view === 'mobile' ? 'grid-cols-1' : view === 'tablet' ? 'grid-cols-2' : 'grid-cols-3';
  const showDesktopNav = view !== 'mobile';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0f0f14] p-4">
        <div className="flex flex-wrap gap-2">
          {views.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === view;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'border-orange-400/70 bg-orange-400/10 text-orange-300'
                    : 'border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-400">
          Your viewport: <span className="font-semibold text-white">{viewportWidth}px</span>
          <span className="mx-2 text-slate-600">·</span>
          Preview: <span className="font-semibold text-orange-300">{activeView.width}</span>
        </p>
      </div>

      <div className="flex justify-center rounded-2xl border border-white/10 bg-[#0b0b0f] p-3 sm:p-6">
        <div
          className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#0f0f14] transition-all duration-500"
          style={{ maxWidth: activeView.width }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="text-sm font-bold text-white">
              D<span className="text-orange-400">.</span>
            </span>
            {showDesktopNav ? (
              <div className="flex items-center gap-3 text-[10px] text-slate-300">
                <span>About</span>
                <span>Skills</span>
                <span>Projects</span>
                <span className="rounded border border-orange-400/60 px-2 py-1 text-orange-300">Contact</span>
              </div>
            ) : (
              <Menu size={16} className="text-slate-300" />
            )}
          </div>

          <div className={view === 'mobile' ? 'px-4 py-6' : 'px-5 py-8'}>
            <p className="text-[9px] tracking-[0.25em] text-orange-400">FULL STACK DEVELOPER</p>
            <p className={`mt-2 font-bold leading-tight text-white ${view === 'mobile' ? 'text-xl' : 'text-2xl'}`}>
              Building responsive <span className="text-orange-400">interfaces</span>
            </p>
            <p className="mt-2 max-w-md text-[11px] leading-relaxed text-slate-400">
              The layout reflows as the available width changes. This preview swaps between real breakpoint layouts.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded bg-orange-500 px-3 py-1.5 text-[10px] font-semibold text-[#0b0b0f]">
                View work
              </span>
              <span className="rounded border border-white/15 px-3 py-1.5 text-[10px] text-slate-200">
                Contact
              </span>
            </div>
          </div>

          <div className={`grid gap-2 border-t border-white/10 p-3 ${columns}`}>
            {['Projects', 'Skills', 'Journey'].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-[#14141a] p-3">
                <p className="text-[10px] text-orange-400">{item}</p>
                <div className="mt-2 h-1.5 w-2/3 rounded bg-white/15" />
                <div className="mt-1.5 h-1.5 w-full rounded bg-white/10" />
                <div className="mt-1.5 h-1.5 w-4/5 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Mobile', detail: '1 column · stacked nav', active: view === 'mobile' },
          { label: 'Tablet', detail: '2 columns · condensed nav', active: view === 'tablet' },
          { label: 'Desktop', detail: '3 columns · full nav', active: view === 'desktop' },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border p-4 transition ${
              item.active ? 'border-orange-400/40 bg-orange-400/5' : 'border-white/10 bg-[#121218]'
            }`}
          >
            <p className="text-sm font-semibold text-white">{item.label}</p>
            <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResponsiveDemo;
