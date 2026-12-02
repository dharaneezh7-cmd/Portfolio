import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, KeyRound, LockKeyhole, LogIn, LogOut, ShieldCheck } from 'lucide-react';

const flow = [
  {
    title: 'Login request',
    description: 'The admin submits an email and password to POST /api/auth/login.',
    icon: KeyRound,
  },
  {
    title: 'JWT issued',
    description: 'The server signs a token and stores it in an HTTP-only cookie.',
    icon: ShieldCheck,
  },
  {
    title: 'Protected requests',
    description: 'The browser sends the cookie automatically; middleware verifies it.',
    icon: LockKeyhole,
  },
];

export function SecureAdminDemo() {
  const [authenticated, setAuthenticated] = useState(false);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
        <p className="text-xs tracking-[0.25em] text-orange-400">AUTH FLOW</p>
        <ol className="mt-4 space-y-4">
          {flow.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-400/30 bg-orange-400/10 text-orange-300">
                  <Icon size={15} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {index + 1}. {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-black/40">
          <div className="border-b border-white/10 px-3 py-2 text-[10px] tracking-wider text-slate-500">
            SERVER — COOKIE OPTIONS
          </div>
          <pre className="overflow-x-auto p-3 text-[10px] leading-relaxed text-slate-300">
            <code>{`res.cookie(COOKIE_NAME, token, {
  httpOnly: true,
  sameSite: 'lax',
  secure: NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});`}</code>
          </pre>
        </div>

        <Link
          to="/admin/login"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-[#0b0b0f] transition hover:bg-orange-400"
        >
          Open real admin login
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs tracking-[0.25em] text-orange-400">PROTECTED PANEL</p>
          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] ${
              authenticated
                ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                : 'border-rose-400/30 bg-rose-400/10 text-rose-300'
            }`}
          >
            {authenticated ? 'Authenticated' : 'Locked'}
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#0f0f14] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            {authenticated ? <ShieldCheck size={16} className="text-emerald-400" /> : <LockKeyhole size={16} className="text-rose-400" />}
            Admin dashboard preview
          </div>
          <div className="mt-4 space-y-2.5">
            {['Profile', 'Projects', 'Skills', 'Custom pages'].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
              >
                <span className="text-slate-300">{row}</span>
                <span className={authenticated ? 'text-emerald-300' : 'text-slate-600'}>
                  {authenticated ? 'Editable' : '••••••'}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAuthenticated((value) => !value)}
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
              authenticated
                ? 'border-white/20 text-slate-200 hover:border-rose-400/50 hover:text-rose-300'
                : 'border-orange-400/60 text-orange-300 hover:bg-orange-400 hover:text-[#0b0b0f]'
            }`}
          >
            {authenticated ? <LogOut size={15} /> : <LogIn size={15} />}
            {authenticated ? 'Sign out of demo' : 'Simulate admin login'}
          </button>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          This is a client-side simulation. The real dashboard verifies a signed JWT from the HTTP-only cookie before
          every protected API call, so the token is never exposed to JavaScript.
        </p>
      </div>
    </div>
  );
}

export default SecureAdminDemo;
