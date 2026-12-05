'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/lib/data/projects';
import { useSpotlight } from '@/lib/useSpotlight';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';

type Props = { project: Project };

const MAX_TAGS = 5;

export default function ProjectCard({ project }: Props) {
  const onMove = useSpotlight();
  const extra = project.tags.length - MAX_TAGS;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      style={{ ['--spot' as string]: `${project.accent}40` }}
      className="card group h-full flex flex-col"
    >
      <div className="relative h-48 overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
        <ProjectVisual project={project} />
        <div className="absolute top-3 left-3 z-10">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className="card-content p-6 flex flex-col flex-1">
        <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>
          {project.date}
        </p>
        <h3 className="font-display font-bold text-xl leading-tight" style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h3>
        <p className="font-medium text-sm mt-1 mb-3" style={{ color: project.accent }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-5 line-clamp-4" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, MAX_TAGS).map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
            {extra > 0 && <span className="chip">+{extra}</span>}
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}
