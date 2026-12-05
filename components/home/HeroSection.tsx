'use client';

import { useEffect, useState, Suspense, lazy } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';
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

  return (
    <div className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20 md:pt-32">
      {/* Backdrop */}
      <div className="hero-grid" />
      <div
        className="aurora w-[32rem] h-[32rem] -top-40 -left-32 opacity-25"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 65%)' }}
      />
      <div
        className="aurora w-[28rem] h-[28rem] top-1/3 -right-40 opacity-15"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 65%)', animationDelay: '-6s' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        {/* Left: text */}
        <div className="relative z-10">
          {/* Intro + availability */}
          <motion.div {...fadeUp(0.05)} className="flex flex-wrap items-center gap-3 mb-8">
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
                className={`inline-block mr-[0.22em] ${i >= HEADLINE.length - 2 ? 'gradient-text' : ''}`}
                style={i >= HEADLINE.length - 2 ? undefined : { color: 'var(--text-primary)' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p {...fadeUp(0.7)} className="text-lg sm:text-xl md:text-2xl mb-4 min-h-[1.6em]" style={{ color: 'var(--text-secondary)' }}>
            Sanni Olanrewaju — <Typewriter paused={reduceMotion} />
          </motion.p>

          <motion.p {...fadeUp(0.8)} className="text-[0.95rem] sm:text-base max-w-xl mb-9 leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
            6+ years shipping products across fintech, mobility, travel and AI — from payment ledgers and
            realtime dispatch to multi-agent LLM pipelines. I design the architecture, build the core, and
            grow the teams that keep it running.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.9)} className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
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
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden md:inline-flex items-center gap-2 ml-2 font-mono text-xs"
              style={{ color: 'var(--text-tertiary)' }}
            >
              or press <span className="kbd">⌘ K</span> to explore
            </button>
          </motion.div>

          {/* Right now */}
          <motion.div {...fadeUp(1.05)} className="mt-12">
            <p className="font-mono text-[0.68rem] tracking-[0.18em] uppercase mb-3" style={{ color: 'var(--text-tertiary)' }}>
              Right now
            </p>
            <div className="flex flex-wrap gap-2.5">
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

        {/* Right: 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block relative h-[520px] w-full"
        >
          <div
            className="absolute inset-10 rounded-full blur-3xl opacity-25"
            style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
          />
          <Suspense fallback={null}>
            <HeroCanvas />
          </Suspense>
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
