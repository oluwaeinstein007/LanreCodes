'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import type { Project } from '@/lib/data/projects';
import { useSpotlight } from '@/lib/useSpotlight';
import { useUI } from '@/lib/useUI';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';

type Props = { project: Project; index: number };

export default function FeaturedProject({ project, index }: Props) {
  const flip = index % 2 === 1;
  const onMove = useSpotlight();
  const openProject = useUI((s) => s.openProject);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      className="card group grid grid-cols-1 lg:grid-cols-12"
      style={{ ['--spot' as string]: `${project.accent}33` }}
    >
      {/* Visual */}
      <div
        className={`relative lg:col-span-7 min-h-[230px] sm:min-h-[320px] lg:min-h-[460px] overflow-hidden ${flip ? 'lg:order-2' : ''}`}
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <ProjectVisual project={project} variant="feature" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: `inset 0 0 120px ${project.accent}18` }}
        />
      </div>

      {/* Story */}
      <div className="card-content lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <StatusBadge status={project.status} />
          <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{project.date}</span>
        </div>

        <h3 className="font-display font-bold text-3xl md:text-4xl leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h3>
        <p className="font-medium mt-1 mb-4" style={{ color: project.accent }}>{project.subtitle}</p>

        {project.role && (
          <p
            className="inline-flex self-start items-center rounded-lg px-3 py-1 font-mono text-xs mb-4"
            style={{ background: `${project.accent}1a`, color: project.accent, border: `1px solid ${project.accent}44` }}
          >
            {project.role}
          </p>
        )}

        <p className="text-[0.95rem] leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        {project.highlights && (
          <ul className="space-y-2.5 mb-6">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <Check size={15} className="mt-0.5 shrink-0" style={{ color: project.accent }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ProjectLinks project={project} prominent />
          <button
            onClick={() => openProject(project.id)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors"
            style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-hover)' }}
          >
            Case study <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
