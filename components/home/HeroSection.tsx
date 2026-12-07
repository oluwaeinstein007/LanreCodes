'use client';

import { useEffect, useState, Suspense, lazy } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';
import ModKey from '@/components/ui/ModKey';
import GridBackdrop from '@/components/ui/GridBackdrop';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import { useUI } from '@/lib/useUI';
import { scrollToSection } from '@/lib/scrollToSection';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const ROLES = ['Engineering Lead', 'CTO', 'AI Engineer', 'Founder', 'Backend Architect'];

function Typewriter({ paused }: { paused: boolean }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (paused) return;
    const current = ROLES[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIdx((i) => (i + 1) % ROLES.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, paused]);

  if (paused) return <span className="accent-text">{ROLES.slice(0, 3).join(' · ')}</span>;

  return (
    <span className="accent-text" aria-live="off">
      {displayed}
      <span className="animate-pulse" aria-hidden="true">|</span>
    </span>
  );
}

const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const HEADLINE = 'I build and lead systems that scale.'.split(' ');

const NOW = [
  { name: 'Anthyx', role: 'Founder & CEO', color: '#f97316', href: 'https://useanthyx.com' },
  { name: 'Travel Avatar', role: 'CTO', color: '#38bdf8', href: undefined },
  { name: 'E-TiGO', role: 'Eng. Lead · contract, shipped', color: '#22c55e', href: 'https://www.etigorides.com' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function HeroSection() {
  const { reduceMotion } = useReduceMotionStore();
  const setPaletteOpen = useUI((s) => s.setPaletteOpen);
  const haloMask = 'radial-gradient(circle, #000 30%, transparent 70%)';

  return (
    <div className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-24 md:pt-32">
      {/* Backdrop — mirrored left/right so the composition stays balanced */}
      <GridBackdrop />
      <div
        aria-hidden="true"
        className="aurora absolute pointer-events-none rounded-full blur-[90px] w-[30rem] h-[30rem] -top-32 -left-40 opacity-25"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 65%)' }}
      />
      <div
        aria-hidden="true"
        className="aurora absolute pointer-events-none rounded-full blur-[90px] w-[30rem] h-[30rem] -top-32 -right-40 opacity-20"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 65%)', animationDelay: '-9s' }}
      />

      {/* 3D shape as a centred halo behind the copy */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-[42%] lg:top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(130vw,820px)] lg:w-[min(72vw,820px)] aspect-square pointer-events-none opacity-25 lg:opacity-40"
        style={{ maskImage: haloMask, WebkitMaskImage: haloMask }}
      >
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-[clamp(1.25rem,5vw,3rem)] flex flex-col items-center text-center">
        {/* Intro + availability */}
        <motion.div {...fadeUp(0.05)} className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="relative w-10 h-10 rounded-full overflow-hidden ring-2" style={{ ['--tw-ring-color' as string]: 'var(--accent)' }}>
            <Image
              src="/profile/lanreFace.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover"
              style={{ transform: 'scale(1.7)', transformOrigin: '50% 32%' }}
              priority
            />
          </span>
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>Open to roles &amp; advisory</span>
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          {HEADLINE.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={reduceMotion ? {} : wordVariants}
              initial="hidden"
              animate="visible"
              className={`inline-block mx-[0.11em] ${i >= HEADLINE.length - 2 ? 'gradient-text' : ''}`}
              style={i >= HEADLINE.length - 2 ? undefined : { color: 'var(--text-primary)' }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p {...fadeUp(0.7)} className="text-lg sm:text-xl md:text-2xl mb-4 min-h-[1.6em]" style={{ color: 'var(--text-secondary)' }}>
          Sanni Olanrewaju — <Typewriter paused={reduceMotion} />
        </motion.p>

        <motion.p {...fadeUp(0.8)} className="text-[0.95rem] sm:text-base max-w-xl mb-9 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          6+ years shipping products across fintech, mobility, travel and AI — from payment ledgers and
          realtime dispatch to multi-agent LLM pipelines. I design the architecture, build the core, and
          grow the teams that keep it running.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.9)} className="w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Magnetic>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-mono text-sm font-medium transition-shadow duration-300 hover:shadow-[0_0_32px_var(--accent-glow)]"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <Link
              href="/resume"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-mono text-sm font-medium transition-colors"
              style={{ background: 'var(--surface-2)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
            >
              <FileText size={16} />
              Resume
            </Link>
          </Magnetic>
        </motion.div>

        <motion.button
          {...fadeUp(1.0)}
          onClick={() => setPaletteOpen(true)}
          className="hidden md:inline-flex items-center gap-2 mt-5 font-mono text-xs"
          style={{ color: 'var(--text-tertiary)' }}
        >
          or press <span className="kbd"><ModKey /> K</span> to explore
        </motion.button>

        {/* Right now */}
        <motion.div {...fadeUp(1.1)} className="mt-12 flex flex-col items-center">
          <p className="font-mono text-[0.68rem] tracking-[0.18em] uppercase mb-3" style={{ color: 'var(--text-tertiary)' }}>
            Right now
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {NOW.map((c) => {
              const inner = (
                <>
                  <span className="w-2 h-2 rounded-full" style={{ background: c.color, boxShadow: `0 0 10px ${c.color}` }} />
                  <span className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{c.name}</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{c.role}</span>
                </>
              );
              const cls = 'inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2 transition-colors hover:border-[var(--border-hover)]';
              const style = { background: 'color-mix(in srgb, var(--surface-2) 80%, transparent)', border: '1px solid var(--border)' };
              return c.href ? (
                <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>
              ) : (
                <div key={c.name} className={cls} style={style}>{inner}</div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        onClick={() => scrollToSection('about')}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        style={{ color: 'var(--text-tertiary)' }}
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[0.65rem] tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </div>
  );
}
