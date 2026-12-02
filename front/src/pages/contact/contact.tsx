import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export function ContactPage() {
  const { data, loading } = usePortfolio();
  const reduceMotion = useReducedMotion();
  const contact = data?.contact;
  const socials = data?.socialLinks || [];

  const headline = contact?.headline || "Have an idea? Let's build it together.";
  const [firstPart, secondPart] = headline.includes('?')
    ? [headline.split('?')[0] + '?', headline.split('?').slice(1).join('?').trim()]
    : [headline, ''];

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#0A0A0C] px-4 pb-20 pt-10 text-white sm:px-6 sm:pt-14">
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

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="border-b border-white/[0.07] pb-8"
        >
          <p className="text-[10px] font-semibold tracking-[0.32em] text-[#E87A24]">
            LET&apos;S CONNECT
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            {firstPart} {secondPart && <span className="text-[#E87A24]">{secondPart}</span>}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {contact?.subtext ||
              "I'm always interested in learning, collaborating, and exploring new opportunities."}
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="relative overflow-hidden rounded-2xl border border-[#E87A24]/30 bg-white/[0.03] p-6 shadow-[0_0_40px_rgba(232,122,36,0.08)] backdrop-blur-xl sm:p-8"
          >
            <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-[#E87A24]/15 blur-3xl" />

            <div className="relative">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#F2A15F]">
                DIRECT CHANNELS
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">Contact Information</h2>
              <p className="mt-1.5 text-sm text-slate-400">
                {contact?.availability || 'Open to opportunities and collaborations'}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 p-4">
                  <Mail className="mt-0.5 shrink-0 text-[#E87A24]" size={18} />
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </div>
                    <a
                      href={contact?.email ? `mailto:${contact.email}` : 'mailto:your-email@example.com'}
                      className="break-all text-sm text-slate-200 transition hover:text-[#F2A15F]"
                    >
                      {contact?.email || 'your-email@example.com'}
                    </a>
                  </div>
                </div>

                {contact?.phone && (
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 p-4">
                    <Phone className="mt-0.5 shrink-0 text-[#E87A24]" size={18} />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Phone
                      </div>
                      <div className="text-sm text-slate-200">{contact.phone}</div>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 p-4">
                  <MapPin className="mt-0.5 shrink-0 text-[#E87A24]" size={18} />
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Location
                    </div>
                    <div className="text-sm text-slate-200">{contact?.location || 'India'}</div>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={contact?.email ? `mailto:${contact.email}` : 'mailto:your-email@example.com'}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E87A24] px-5 py-3 text-xs font-bold text-[#0A0A0C] shadow-[0_10px_30px_rgba(232,122,36,0.22)] transition hover:bg-[#F28C3C] sm:text-sm"
                >
                  Get In Touch <ArrowUpRight size={17} />
                </a>
              </div>
              {loading && <p className="mt-4 text-xs text-slate-500">Loading contact details...</p>}
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8"
          >
            <p className="text-[10px] font-semibold tracking-[0.24em] text-slate-400">
              NETWORK &amp; PROFILES
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">Social Links</h2>
            <p className="mt-1.5 text-sm text-slate-400">Find me on these platforms.</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {(socials.length
                ? socials
                : [
                    { platform: 'GitHub', label: 'GitHub', url: 'https://github.com/' },
                    { platform: 'LinkedIn', label: 'LinkedIn', url: 'https://linkedin.com/' },
                  ]
              ).map((s) => (
                <a
                  key={s._id || s.platform}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel={s.url.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-4 transition hover:border-[#E87A24]/45 hover:bg-white/[0.04]"
                >
                  <div className="min-w-0 pr-3">
                    <div className="text-sm font-semibold text-white group-hover:text-[#F7C79E]">
                      {s.label || s.platform}
                    </div>
                    <div className="mt-0.5 break-all text-xs text-slate-400">{s.url}</div>
                  </div>
                  <ArrowUpRight
                    className="shrink-0 text-slate-500 transition group-hover:text-[#E87A24]"
                    size={18}
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
