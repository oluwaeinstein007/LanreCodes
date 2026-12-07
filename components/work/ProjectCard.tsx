'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data/projects';
import { useTilt } from '@/lib/useTilt';
import { useUI } from '@/lib/useUI';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';

type Props = { project: Project };

const MAX_TAGS = 4;

export default function ProjectCard({ project }: Props) {
  const tilt = useTilt(4);
  const openProject = useUI((s) => s.openProject);
  const extra = project.tags.length - MAX_TAGS;

  return (
    <article
      {...tilt}
      onClick={() => openProject(project.id)}
      style={{ ['--spot' as string]: `${project.accent}40` }}
      className="card card-clickable tilt group h-full flex flex-col"
      data-cursor="View"
    >
      <div className="relative h-40 sm:h-48 overflow-hidden shrink-0" style={{ borderBottom: '1px solid var(--border)' }}>
        <ProjectVisual project={project} />
        {/* Scrim so badges stay legible over busy cover art */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 z-10">
          <StatusBadge status={project.status} />
        </div>
        {project.featured && (
          <span
            className="absolute top-3 right-3 z-10 badge"
            style={{ color: project.accent, borderColor: `${project.accent}55`, background: 'color-mix(in srgb, var(--surface) 70%, transparent)' }}
          >
            ★ Case study
          </span>
        )}
      </div>

      <div className="card-content p-5 sm:p-6 flex flex-col flex-1">
        <p className="font-mono text-[0.7rem] mb-2" style={{ color: 'var(--text-tertiary)' }}>
          {project.date}
        </p>
        <h3 className="font-display font-bold text-xl leading-tight" style={{ color: 'var(--text-primary)' }}>
          <button
            onClick={(e) => { e.stopPropagation(); openProject(project.id); }}
            className="text-left focus-visible:underline"
            aria-label={`${project.title} — view details`}
          >
            {project.title}
          </button>
        </h3>
        <p className="font-medium text-sm mt-1 mb-3 line-clamp-1" style={{ color: project.accent }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-5 line-clamp-2 sm:line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, MAX_TAGS).map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
            {extra > 0 && <span className="chip">+{extra}</span>}
          </div>
          <div className="flex items-center justify-between gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
            <ProjectLinks project={project} compact />
            <span
              className="inline-flex items-center gap-1 font-mono text-xs shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]"
              style={{ color: 'var(--text-tertiary)' }}
              aria-hidden="true"
            >
              Details <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
