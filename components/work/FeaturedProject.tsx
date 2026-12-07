'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import type { Project } from '@/lib/data/projects';
import { useTilt } from '@/lib/useTilt';
import { useUI } from '@/lib/useUI';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';

type Props = {
  project: Project;
  index: number;
  total: number;
  /** Scroll progress through the whole stack (0 → 1). */
  progress: MotionValue<number>;
  /** Cards pin and stack while scrolling (needs a viewport tall enough to show a whole card). */
  sticky: boolean;
  /** Shrink-and-dim as the next card covers this one (motion allowed). */
  stacked: boolean;
};

/** Tags shown before "+N": fewer on phones so a pinned card fits on screen. */
const MAX_TAGS = 6;
const MAX_TAGS_MOBILE = 4;

export default function FeaturedProject({ project, index, total, progress, sticky, stacked }: Props) {
  const openProject = useUI((s) => s.openProject);
  const tilt = useTilt(5);

  // Each card shrinks a little and dims once the next one starts sliding over it.
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const shade = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, index === total - 1 ? 0 : 0.35]);

  const extra = project.tags.length - MAX_TAGS;
  const extraMobile = project.tags.length - MAX_TAGS_MOBILE;

  return (
    // The wrapper is what sticks; the article inside is what scales.
    <div
      className={sticky ? 'sticky top-[calc(4.75rem+var(--i)*0.6rem)] lg:top-[calc(6.5rem+var(--i)*1.25rem)]' : undefined}
      style={{ ['--i' as string]: index }}
    >
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          scale: stacked ? scale : 1,
          transformOrigin: '50% 0%',
          ['--spot' as string]: `${project.accent}2e`,
          ['--card-accent' as string]: project.accent,
        }}
        className="card featured-card group grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:min-h-[34rem]"
      >
        {/* Story */}
        <div className="card-content order-2 lg:order-1 p-5 sm:p-8 lg:p-10 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <StatusBadge status={project.status} />
              <span className="font-mono text-[0.7rem] truncate" style={{ color: 'var(--text-tertiary)' }}>{project.date}</span>
            </div>
            <span className="hidden sm:inline font-mono text-xs shrink-0" style={{ color: 'var(--text-tertiary)' }}>
              <span style={{ color: project.accent }}>{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-display font-bold text-[1.9rem] sm:text-4xl leading-[1.05] tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <p className="font-medium mt-1.5" style={{ color: project.accent }}>{project.subtitle}</p>
          {project.role && (
            <p className="hidden sm:block font-mono text-xs mt-2.5" style={{ color: 'var(--text-tertiary)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Role ·</span> {project.role}
            </p>
          )}

          <p className="text-[0.95rem] leading-relaxed mt-4 sm:mt-5 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>

          {project.highlights && (
            <ul className="hidden sm:block space-y-2.5 mt-5">
              {project.highlights.slice(0, 2).map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <Check size={15} className="mt-0.5 shrink-0" style={{ color: project.accent }} />
                  <span className="line-clamp-2">{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-5 sm:pt-6">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {/* .chip sets its own display, so breakpoint visibility lives on a wrapper */}
              {project.tags.slice(0, MAX_TAGS).map((t, i) => (
                <span key={t} className={i >= MAX_TAGS_MOBILE ? 'hidden sm:inline-flex' : 'inline-flex'}>
                  <span className="chip">{t}</span>
                </span>
              ))}
              {extraMobile > 0 && <span className="inline-flex sm:hidden"><span className="chip">+{extraMobile}</span></span>}
              {extra > 0 && <span className="hidden sm:inline-flex"><span className="chip">+{extra}</span></span>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ProjectLinks project={project} prominent />
              <button
                onClick={() => openProject(project.id)}
                className="group/cs inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors hover:bg-[var(--surface-2)]"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
              >
                Case study <ArrowRight size={13} className="transition-transform group-hover/cs:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Visual — tilts toward the pointer */}
        <div
          className="tilt-stage relative order-1 lg:order-2 h-[min(13rem,30svh)] sm:h-80 lg:h-auto overflow-hidden cursor-pointer border-b lg:border-b-0 lg:border-l"
          style={{ borderColor: 'var(--border)' }}
          onPointerMove={tilt.onPointerMove}
          onPointerLeave={tilt.onPointerLeave}
          onClick={() => openProject(project.id)}
          data-cursor="Open"
        >
          <ProjectVisual project={project} variant="feature" />
        </div>

        {/* Dims a card once the next one covers it */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[2]"
          style={{ background: 'var(--bg)', opacity: stacked ? shade : 0 }}
        />
      </motion.article>
    </div>
  );
}
