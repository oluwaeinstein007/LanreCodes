'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data/projects';
import { useSpotlight } from '@/lib/useSpotlight';
import { useUI } from '@/lib/useUI';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';

type Props = { project: Project };

const MAX_TAGS = 4;

export default function ProjectCard({ project }: Props) {
  const onMove = useSpotlight();
  const openProject = useUI((s) => s.openProject);
  const extra = project.tags.length - MAX_TAGS;

  return (
    <article
      onMouseMove={onMove}
      onClick={() => openProject(project.id)}
      style={{ ['--spot' as string]: `${project.accent}40` }}
      className="card card-clickable group h-full flex flex-col"
    >
      <div className="relative h-44 sm:h-48 overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
        <ProjectVisual project={project} />
        <div className="absolute top-3 left-3 z-10">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className="card-content p-5 sm:p-6 flex flex-col flex-1">
        <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>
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
        <p className="font-medium text-sm mt-1 mb-3" style={{ color: project.accent }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, MAX_TAGS).map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
            {extra > 0 && <span className="chip">+{extra}</span>}
          </div>
          <div className="flex items-center justify-between gap-3">
            <ProjectLinks project={project} />
            <span
              className="inline-flex items-center gap-1 font-mono text-xs shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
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
