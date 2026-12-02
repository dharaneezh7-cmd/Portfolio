import { useState } from 'react';
import { CheckCircle2, Database, RefreshCw } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export function DynamicContentDemo() {
  const { data, refresh } = usePortfolio();
  const [refreshing, setRefreshing] = useState(false);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);

  const summary = {
    profile: data?.profile?.name ?? null,
    skills: data?.skills?.length ?? 0,
    experience: data?.experience?.length ?? 0,
    projects: data?.projects?.length ?? 0,
    education: data?.education?.length ?? 0,
    achievements: data?.achievements?.length ?? 0,
    customPages: data?.customPages?.length ?? 0,
    customPageItems: data?.customPageItems?.length ?? 0,
  };

  const stats = [
    { label: 'Skills', value: summary.skills },
    { label: 'Experience', value: summary.experience },
    { label: 'Projects', value: summary.projects },
    { label: 'Education', value: summary.education },
    { label: 'Achievements', value: summary.achievements },
    { label: 'Custom pages', value: summary.customPages },
  ];

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refresh();
      setLastSynced(new Date());
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0f0f14] p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-2 text-emerald-300">
            <Database size={18} />
          </span>
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
              <CheckCircle2 size={14} className="text-emerald-400" /> Live aggregate feed
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              GET /api/portfolio → MongoDB → React context
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {lastSynced && (
            <span className="text-[11px] text-slate-500">
              Synced {lastSynced.toLocaleTimeString()}
            </span>
          )}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-orange-400/60 px-3 py-2 text-xs font-semibold text-orange-300 transition hover:bg-orange-400 hover:text-[#0b0b0f] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            {refreshing ? 'Refreshing' : 'Refresh data'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-white/10 bg-[#121218] p-4">
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="text-xs font-medium text-slate-300">Response snapshot</span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
              200 OK
            </span>
          </div>
          <pre className="max-h-[260px] overflow-auto p-4 text-[11px] leading-relaxed text-slate-300">
            <code>{JSON.stringify({ status: 'success', data: summary }, null, 2)}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121218] p-5">
          <p className="text-xs tracking-[0.25em] text-orange-400">WHY IT MATTERS</p>
          <ul className="mt-3 space-y-3 text-sm text-slate-300">
            <li>Every public page reads from the same context, so there is one source of truth.</li>
            <li>New projects, skills, or custom pages appear without a frontend redeploy.</li>
            <li>The refresh button calls the same loader used on first page load.</li>
          </ul>
          <p className="mt-4 rounded-lg border border-white/10 bg-black/30 p-3 text-[11px] text-slate-400">
            Try editing content in the admin dashboard, then press refresh here. The counts and JSON update live.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DynamicContentDemo;
