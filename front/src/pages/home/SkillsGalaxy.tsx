import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Atom, Braces, Database, Hexagon, MousePointerClick, Terminal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Tech {
  name: string;
  detail: string;
  icon: LucideIcon;
}

const TECH: Tech[] = [
  { name: 'React', detail: 'Component-driven interfaces', icon: Atom },
  { name: 'TypeScript', detail: 'Typed, maintainable code', icon: Braces },
  { name: 'Node.js', detail: 'APIs and server logic', icon: Hexagon },
  { name: 'Python', detail: 'Scripting and data work', icon: Terminal },
  { name: 'MongoDB', detail: 'Flexible data models', icon: Database },
];

const TRAITS = [
  {
    label: 'Problem Solver',
    proof: 'Breaks ambiguous problems into small, shippable steps.',
  },
  {
    label: 'Performant Code',
    proof: 'Ships measured, optimized UI and API paths.',
  },
  {
    label: 'Team First',
    proof: 'Communicates clearly and shares ownership of outcomes.',
  },
  {
    label: 'Fast Learner',
    proof: 'Picks up new stacks quickly and ships real work.',
  },
];

const PARTICLES = [
  { left: 20, top: 24, size: 3, delay: 0, duration: 5 },
  { left: 32, top: 16, size: 2, delay: 0.8, duration: 6 },
  { left: 68, top: 20, size: 3, delay: 0.3, duration: 5.5 },
  { left: 80, top: 34, size: 2, delay: 1.2, duration: 6.5 },
  { left: 16, top: 46, size: 2, delay: 0.5, duration: 4.8 },
  { left: 27, top: 62, size: 3, delay: 1.5, duration: 5.8 },
  { left: 74, top: 58, size: 2, delay: 0.2, duration: 5.2 },
  { left: 84, top: 72, size: 3, delay: 1.1, duration: 6.2 },
  { left: 48, top: 12, size: 2, delay: 0.9, duration: 4.6 },
  { left: 58, top: 82, size: 2, delay: 0.6, duration: 5.4 },
  { left: 38, top: 84, size: 2, delay: 1.4, duration: 6.4 },
  { left: 90, top: 50, size: 2, delay: 0.4, duration: 5.1 },
];

function CrystallineBust() {
  return (
    <svg
      viewBox="0 0 220 260"
      aria-hidden="true"
      className="relative z-10 h-[80%] w-auto drop-shadow-[0_0_28px_rgba(232,122,36,0.32)]"
    >
      <defs>
        <linearGradient id="bustSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE3C7" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E8A05C" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4A220C" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="bustFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="bustBottomMask">
          <rect x="0" y="0" width="220" height="260" fill="url(#bustFade)" />
        </mask>
        <linearGradient id="bustEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3E6" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E87A24" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="bustCore">
          <stop offset="0%" stopColor="#FFD9B0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#E87A24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="132" rx="84" ry="96" fill="url(#bustCore)" opacity="0.25" />

      <g mask="url(#bustBottomMask)">
        <path
          d="M24 260 C34 205 64 181 88 171 L132 171 C156 181 186 205 196 260 Z"
          fill="url(#bustSkin)"
          opacity="0.48"
        />
        <path d="M24 260 C34 205 64 181 88 171 L110 171 L110 260 Z" fill="#FFFFFF" opacity="0.05" />
      <path d="M92 146 L128 146 L133 180 L87 180 Z" fill="url(#bustSkin)" opacity="0.68" />

      <path
        d="M110 30 C142 30 161 55 161 88 C161 121 142 151 110 157 C78 151 59 121 59 88 C59 55 78 30 110 30 Z"
        fill="url(#bustSkin)"
        opacity="0.8"
      />

      <polygon points="110,30 146,53 134,88 110,83" fill="#FFFFFF" opacity="0.1" />
      <polygon points="110,30 74,53 86,88 110,83" fill="#000000" opacity="0.1" />
      <polygon points="59,88 86,88 110,83 110,108 92,127" fill="#000000" opacity="0.08" />
      <polygon points="161,88 134,88 110,83 110,108 128,127" fill="#FFFFFF" opacity="0.08" />
      <polygon points="110,108 128,127 110,157 92,127" fill="url(#bustEdge)" opacity="0.35" />
      <polygon points="92,180 110,157 128,180 110,205" fill="url(#bustEdge)" opacity="0.14" />

      <path
        d="M110 30 V157 M59 88 H161 M74 53 L134 88 M146 53 L86 88 M92 127 L110 108 L128 127"
        stroke="#FFF3E6"
        strokeOpacity="0.22"
        strokeWidth="0.8"
        fill="none"
      />

      <circle cx="110" cy="198" r="12" fill="url(#bustCore)" opacity="0.55" />
      <circle cx="110" cy="198" r="3" fill="#FFF3E6" opacity="0.85" />
      </g>
    </svg>
  );
}

export function SkillsGalaxy() {
  const reduceMotion = useReducedMotion();
  const [orbit, setOrbit] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeTech, setActiveTech] = useState<number | null>(null);
  const [activeTrait, setActiveTrait] = useState(0);

  const drag = useRef({ active: false, startX: 0, startOrbit: 0, moved: false });

  useEffect(() => {
    if (reduceMotion || dragging || paused) return;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - lastTime) / 1000;
      lastTime = now;
      setOrbit((value) => (value + elapsed * 16) % 360);
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [reduceMotion, dragging, paused]);

  const transition =
    dragging || (!reduceMotion && !paused)
      ? 'none'
      : 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)';

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    drag.current = { active: true, startX: event.clientX, startOrbit: orbit, moved: false };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) > 3) drag.current.moved = true;
    setOrbit(drag.current.startOrbit + delta * 0.55);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const rotateToTech = (index: number) => {
    if (drag.current.moved) return;
    setActiveTech(index);
    setOrbit((value) => value + 360 / TECH.length);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[10px] font-semibold tracking-[0.32em] text-[#E87A24]">SKILLS GALAXY</p>
        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] tracking-[0.16em] text-slate-500">
          05 CORE
        </span>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[420px] select-none">
        <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[#E87A24]/10 blur-[90px]" />
        <div className="pointer-events-none absolute inset-[8%] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute inset-[20%] rounded-full border border-dashed border-[#E87A24]/15" />

        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF3E6" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#E87A24" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFF3E6" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="planetAmber" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFF3E6" />
              <stop offset="45%" stopColor="#E87A24" />
              <stop offset="100%" stopColor="#4A220C" />
            </radialGradient>
            <radialGradient id="planetSlate" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#1E293B" />
            </radialGradient>
            <radialGradient id="planetGlow">
              <stop offset="0%" stopColor="#E87A24" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E87A24" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer circular orbit (r=47) */}
          <circle cx="50" cy="50" r="47" fill="none" stroke="url(#orbitStroke)" strokeWidth="0.25" />

          {/* Tilted dashed elliptical orbit */}
          <g transform="rotate(-24 50 50)">
            <path
              id="tiltedOrbitPath"
              d="M 5,50 A 45,18 0 1,1 95,50 A 45,18 0 1,1 5,50"
              fill="none"
              stroke="rgba(232,122,36,0.28)"
              strokeWidth="0.3"
              strokeDasharray="1.5 1.5"
            />
            {/* Warm amber moon following the exact tilted dashed ellipse */}
            <g>
              <circle cx="0" cy="0" r="3.4" fill="url(#planetGlow)" />
              <circle cx="0" cy="0" r="1.4" fill="url(#planetAmber)" />
              {!reduceMotion && (
                <animateMotion dur="16s" repeatCount="indefinite">
                  <mpath href="#tiltedOrbitPath" />
                </animateMotion>
              )}
            </g>
          </g>

          {/* Secondary tilted elliptical orbit */}
          <g transform="rotate(38 50 50)">
            <path
              id="secondaryOrbitPath"
              d="M 10,50 A 40,45 0 1,1 90,50 A 40,45 0 1,1 10,50"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.25"
            />
            {/* Silver-slate planet following the exact secondary ellipse */}
            <g>
              <circle cx="0" cy="0" r="1.35" fill="url(#planetSlate)" opacity="0.9" />
              {!reduceMotion && (
                <animateMotion dur="22s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#secondaryOrbitPath" />
                </animateMotion>
              )}
            </g>
          </g>

          {/* Ringed amber planet orbiting exactly along the r=47 outer circle */}
          <g>
            <g transform="translate(50 3)">
              <circle cx="0" cy="0" r="4.6" fill="url(#planetGlow)" />
              <ellipse
                cx="0"
                cy="0"
                rx="4"
                ry="1.15"
                fill="none"
                stroke="rgba(255,217,176,0.55)"
                strokeWidth="0.35"
                transform="rotate(-22)"
              />
              <circle cx="0" cy="0" r="2.1" fill="url(#planetAmber)" />
            </g>
            {!reduceMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="45 50 50"
                to="405 50 50"
                dur="28s"
                repeatCount="indefinite"
              />
            )}
          </g>
        </svg>

        <div className="absolute inset-[17%] overflow-hidden rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.16),rgba(232,122,36,0.1)_28%,rgba(10,10,12,0.62)_72%)] shadow-[inset_0_0_60px_rgba(232,122,36,0.14),0_0_80px_rgba(232,122,36,0.12)] backdrop-blur-2xl">
          <div className="absolute left-[16%] top-[12%] h-20 w-20 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_35%,transparent_65%,rgba(232,122,36,0.08))]" />

          <div className="pointer-events-none absolute inset-0">
            {PARTICLES.map((particle, index) => (
              <motion.span
                key={`${particle.left}-${particle.top}`}
                className="absolute rounded-full bg-[#FFD9B0]"
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  width: particle.size,
                  height: particle.size,
                }}
                animate={
                  reduceMotion
                    ? { opacity: 0.45 }
                    : { opacity: [0.15, 0.85, 0.15], y: [0, -6, 0], scale: [1, 1.4, 1] }
                }
                transition={{
                  duration: particle.duration,
                  delay: particle.delay + index * 0.08,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          <div className="flex h-full w-full items-center justify-center">
            <CrystallineBust />
          </div>
        </div>

        <div
          className="absolute inset-0 z-30 cursor-grab touch-pan-y active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={() => {
            if (!drag.current.moved) setOrbit((value) => value + 14);
            drag.current.moved = false;
          }}
        >
          <div
            className="absolute inset-0"
            style={{ transform: `rotate(${orbit}deg)`, transition }}
          >
            {TECH.map((tech, index) => {
              const angle = ((index * 360) / TECH.length - 90) * (Math.PI / 180);
              const x = 50 + Math.cos(angle) * 42;
              const y = 50 + Math.sin(angle) * 42;
              const Icon = tech.icon;
              const isActive = activeTech === index;

              return (
                <div
                  key={tech.name}
                  className="absolute"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div
                    className="origin-center"
                    style={{ transform: `translate(-50%, -50%) rotate(${-orbit}deg)`, transition }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}
                      onClick={(event) => {
                        event.stopPropagation();
                        rotateToTech(index);
                      }}
                      aria-label={`${tech.name}: ${tech.detail}`}
                      title={`${tech.name} — ${tech.detail}`}
                      className={`group relative flex h-11 w-11 items-center justify-center rounded-full border bg-[#101015]/90 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:scale-110 hover:border-[#E87A24]/60 hover:text-[#F7C79E] sm:h-12 sm:w-12 ${
                        isActive
                          ? 'border-[#E87A24]/70 text-[#F7C79E] shadow-[0_0_26px_rgba(232,122,36,0.28)]'
                          : 'border-white/15 text-slate-300'
                      }`}
                    >
                      <Icon size={17} />
                      <span
                        className={`pointer-events-none absolute left-1/2 top-full z-30 mt-2 w-40 -translate-x-1/2 rounded-lg border border-white/10 bg-[#121218]/95 px-2.5 py-2 text-left text-[10px] leading-relaxed text-slate-300 shadow-xl backdrop-blur-xl transition ${
                          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <span className="block font-semibold text-white">{tech.name}</span>
                        {tech.detail}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto mt-2 w-full max-w-[460px] rounded-2xl border border-white/10 bg-[#111116]/85 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-5">
        <span className="inline-flex rounded-full border border-[#E87A24]/30 bg-[#E87A24]/10 px-2.5 py-1 text-[9px] font-semibold tracking-[0.2em] text-[#F2A15F]">
          INTERACTIVE DNA
        </span>
        <h2 className="mt-3 text-lg font-bold tracking-tight text-white">WHY HIRE ME?</h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {TRAITS.map((trait, index) => {
            const selected = activeTrait === index;
            return (
              <button
                key={trait.label}
                type="button"
                onClick={() => setActiveTrait(index)}
                onMouseEnter={() => setActiveTrait(index)}
                aria-pressed={selected}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-medium transition ${
                  selected
                    ? 'border-[#E87A24]/60 bg-[#E87A24]/15 text-[#F7C79E]'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {trait.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 min-h-[42px] rounded-xl border border-white/5 bg-black/20 px-3 py-2.5">
          <AnimatePresence mode="wait">
            <motion.p
              key={TRAITS[activeTrait].label}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-[11px] leading-relaxed text-slate-300"
            >
              {TRAITS[activeTrait].proof}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] tracking-wide text-slate-500">
        <MousePointerClick size={12} className="text-[#E87A24]" />
        Click to rotate / view tech stack
      </p>
    </div>
  );
}

export default SkillsGalaxy;
