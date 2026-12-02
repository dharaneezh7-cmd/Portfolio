import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Layers } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export function CustomPagesDemo() {
  const { data } = usePortfolio();
  const [title, setTitle] = useState('Certifications');
  const [heading, setHeading] = useState('My');
  const [accent, setAccent] = useState('Certifications');
  const [path, setPath] = useState('/certifications');
  const [subheading, setSubheading] = useState(
    'Courses, certificates, and programs that shaped how I build.'
  );

  const customPages = data?.customPages || [];

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Layers size={16} className="text-orange-400" /> Page settings
          </div>
          <p className="mt-1 text-xs text-slate-400">
            These are the same fields the admin dashboard writes to MongoDB.
          </p>

          <div className="mt-4 space-y-3">
            {[
              { label: 'Title', value: title, set: setTitle, placeholder: 'Certifications' },
              { label: 'Heading', value: heading, set: setHeading, placeholder: 'My' },
              { label: 'Accent', value: accent, set: setAccent, placeholder: 'Certifications' },
              { label: 'Path', value: path, set: setPath, placeholder: '/certifications' },
            ].map((field) => (
              <label key={field.label} className="block">
                <span className="text-[11px] text-slate-400">{field.label}</span>
                <input
                  value={field.value}
                  onChange={(event) => field.set(event.target.value)}
                  placeholder={field.placeholder}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400/60"
                />
              </label>
            ))}
            <label className="block">
              <span className="text-[11px] text-slate-400">Subheading</span>
              <textarea
                value={subheading}
                onChange={(event) => setSubheading(event.target.value)}
                rows={2}
                className="mt-1 w-full resize-none rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400/60"
              />
            </label>
          </div>

          <div className="mt-4 rounded-lg border border-dashed border-white/15 bg-black/20 p-3">
            <p className="text-[10px] tracking-wider text-slate-500">NAV LABEL</p>
            <p className="mt-1 text-sm text-slate-200">{title || 'Untitled page'}</p>
            <p className="mt-2 text-[10px] tracking-wider text-slate-500">ROUTE</p>
            <p className="mt-1 text-sm text-orange-300">{path || '/'}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Eye size={16} className="text-orange-400" /> Live preview
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300">
              Unsaved
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0f]">
            <div className="bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.14),transparent_55%)] px-4 py-7 text-center">
              <p className="text-[10px] tracking-[0.3em] text-orange-400">CUSTOM PAGE</p>
              <p className="mt-2 text-xl font-bold text-white">
                {heading || 'Heading'} <span className="text-orange-400">{accent}</span>
              </p>
              <p className="mx-auto mt-2 max-w-sm text-[11px] leading-relaxed text-slate-400">
                {subheading || 'Add a short description for this page.'}
              </p>
            </div>
            <div className="grid gap-2 border-t border-white/10 p-3 sm:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-[#14141a] p-3">
                  <p className="text-[10px] text-orange-400">0{item}</p>
                  <p className="mt-1 text-xs font-semibold text-white">Content card</p>
                  <p className="mt-1 text-[10px] text-slate-500">Add items from the dashboard.</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            In the real dashboard, saving this page makes it available at the route above. Adding items creates the
            cards shown in the preview.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
        <p className="text-xs tracking-[0.25em] text-orange-400">PAGES IN THIS DATABASE</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {customPages.map((page) => (
            <div
              key={page._id || page.path}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121218] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{page.navLabel || page.title}</p>
                <p className="mt-0.5 truncate text-xs text-slate-500">{page.path}</p>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                {page.enabled === false ? 'Disabled' : 'Live'}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          The Features page itself is one of these records. Open it at{' '}
          <Link to="/features" className="text-orange-300 hover:text-orange-200">/features</Link>.
        </p>
      </div>
    </div>
  );
}

export default CustomPagesDemo;
