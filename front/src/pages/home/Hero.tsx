import type { ComponentType } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BriefcaseBusiness,
  Calendar,
  Check,
  Download,
  ListChecks,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SkillsGalaxy } from './SkillsGalaxy';
import heroBg from '../../assets/Gemini_Generated_Image_ttseyittseyittse.png';

type BrandIcon = ComponentType<{ size?: number; className?: string }>;

function GitHubMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

const CHECKLIST = [
  'Full Stack: React, Node.js, TS, Python',
  'Production-Ready UI/UX & System Design',
  'Ready to Relocate / Remote-Friendly',
  'Collaborative & Agile',
];

const METRIC_PATHS = [
  'M2 33 C14 29 20 21 33 24 C47 27 53 13 68 17 C82 21 90 8 118 6',
  'M2 31 C12 32 22 20 35 23 C48 26 55 15 68 19 C82 23 95 10 118 8',
  'M2 34 C16 30 24 18 38 20 C52 22 58 10 72 14 C88 18 99 7 118 5',
];

export const Home = () => {
  const { data, loading } = usePortfolio();
  const reduceMotion = useReducedMotion();
  const profile = data?.profile;

  const name = profile?.name || 'Dharaneesh';
  const greeting = profile?.greeting || "Hi, I'm";
  const roles = profile?.roles?.length ? profile.roles : ['Software Developer', 'Full Stack Developer'];
  const description =
    profile?.description || 'Building high-performance, scalable web apps that solve real-world problems.';
  const resumeUrl = profile?.resumeUrl?.trim();

  const github = data?.socialLinks?.find((social) => /git/i.test(social.platform));
  const linkedin = data?.socialLinks?.find((social) => /linked/i.test(social.platform));

  const socials: Array<{ label: string; href: string; icon: BrandIcon }> = [
    { label: 'GitHub', href: github?.url || 'https://github.com/', icon: GitHubMark },
    { label: 'LinkedIn', href: linkedin?.url || 'https://linkedin.com/', icon: LinkedInMark },
  ];

  const projectCount = Math.max(data?.projects?.length ?? 0, 3);
  const skillCount = Math.max(data?.skills?.length ?? 0, 10);

  const metrics = [
    { value: `${String(projectCount).padStart(2, '0')}+`, label: 'Full-scale Apps' },
    { value: `${String(skillCount).padStart(2, '0')}+`, label: 'Technologies mastered' },
    { value: '100%', label: 'Devoted to Code Quality' },
  ];

  const primaryClass =
    'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E87A24] px-4 py-2.5 text-xs font-bold text-[#0A0A0C] shadow-[0_10px_30px_rgba(232,122,36,0.22)] transition hover:bg-[#F28C3C] sm:text-sm';
  const secondaryClass =
    'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/40 hover:text-[#F7C79E] sm:text-sm';

  const entrance = reduceMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#0A0A0C] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/70 via-[#0A0A0C]/55 to-[#0A0A0C]/90"
      />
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

      <div className="pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-[#E87A24]/[0.12] blur-[150px]" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 h-[620px] w-[620px] rounded-full bg-[#E87A24]/[0.12] blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[520px] rounded-full bg-[#E87A24]/5 blur-[130px]" />

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-10 lg:gap-8 lg:pb-20 lg:pt-14">
        <motion.div
          {...entrance}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col lg:col-span-6"
        >
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl xl:text-6xl">
              {greeting} {name}
            </h1>
            <p className="mt-4 text-base font-semibold tracking-tight text-[#E87A24] sm:text-lg">
              {roles.join(' | ')}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>

            {loading && !data && (
              <p className="mt-3 text-[11px] text-slate-500">Loading live content...</p>
            )}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-[#E87A24]/25 bg-white/[0.035] p-5 shadow-[0_0_45px_rgba(232,122,36,0.08)] backdrop-blur-xl">
              <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-[#E87A24]/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[#F2A15F]">
                    QUICK ACCESS
                  </p>
                  <BriefcaseBusiness size={15} className="text-[#E87A24]/70" />
                </div>

                <div className="mt-5 space-y-2.5">
                  {resumeUrl ? (
                    <a
                      href={resumeUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className={primaryClass}
                    >
                      <Download size={15} />
                      Download Resume (PDF)
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className={primaryClass}
                      title="Resume not uploaded yet — contact me for a copy"
                    >
                      <Download size={15} />
                      Download Resume (PDF)
                    </Link>
                  )}

                  <Link to="/contact" className={secondaryClass}>
                    <Calendar size={15} />
                    Book a 15-min Call
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-[10px] text-slate-500">Reach me directly</p>
                  <div className="flex items-center gap-2">
                    {socials.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-[#E87A24]/50 hover:text-[#F7C79E]"
                        >
                          <Icon size={15} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold tracking-[0.24em] text-slate-400">
                  THE RECRUITER CHECKLIST
                </p>
                <ListChecks size={15} className="text-[#E87A24]/70" />
              </div>

              <ul className="mt-4 space-y-3">
                {CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-[13px]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E87A24]/15 text-[#F2A15F]">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-3 flex items-center gap-3">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-slate-400">KEY METRICS</p>
              <span className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 sm:p-4"
                >
                  <div className="relative z-10">
                    <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[10px] leading-tight text-slate-500 sm:text-[11px]">
                      {metric.label}
                    </p>
                  </div>

                  <svg
                    viewBox="0 0 120 40"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full opacity-60"
                  >
                    <defs>
                      <linearGradient id={`metric-fill-${index}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E87A24" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#E87A24" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${METRIC_PATHS[index]} L118 40 L2 40 Z`}
                      fill={`url(#metric-fill-${index})`}
                    />
                    <path
                      d={METRIC_PATHS[index]}
                      fill="none"
                      stroke="#E87A24"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          {...entrance}
          transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-4 lg:pt-2"
        >
          <SkillsGalaxy />
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
