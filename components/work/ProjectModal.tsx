'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { projects } from '@/lib/data/projects';
import { useUI } from '@/lib/useUI';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import ProjectLinks from './ProjectLinks';
import ScreenGallery from './ScreenGallery';

export default function ProjectModal() {
  const { projectId } = useUI();
  return <AnimatePresence>{projectId && <ProjectDialog key="project-modal" id={projectId} />}</AnimatePresence>;
}

function ProjectDialog({ id }: { id: string }) {
  const { closeProject, openProject } = useUI();
  const closeRef = useRef<HTMLButtonElement>(null);
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    const restoreFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      restoreFocus?.focus?.();
    };
  }, []);

  // Reads the open project from the store at keypress time, so it never acts on a stale render.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { projectId, openProject: open, closeProject: close } = useUI.getState();
      const i = projects.findIndex((p) => p.id === projectId);
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') open(projects[(i + 1) % projects.length].id);
      else if (e.key === 'ArrowLeft') open(projects[(i - 1 + projects.length) % projects.length].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-end md:items-center justify-center md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
        onClick={closeProject}
      />
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full md:max-w-4xl max-h-[92dvh] overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl"
        style={{ background: 'var(--surface)', border: '1px solid var(--border-hover)' }}
      >
        {/* Toolbar */}
        <div
          className="sticky top-0 z-20 flex items-center gap-2 px-4 py-3 md:px-5 glass"
          style={{ borderWidth: '0 0 1px 0' }}
        >
          <StatusBadge status={project.status} />
          <span className="font-mono text-xs truncate" style={{ color: 'var(--text-tertiary)' }}>{project.date}</span>
          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => openProject(prev.id)}
              className="p-2 rounded-lg transition-colors hover:bg-[var(--surface-2)]"
              style={{ color: 'var(--text-secondary)' }}
              aria-label={`Previous project: ${prev.title}`}
              title={`← ${prev.title}`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => openProject(next.id)}
              className="p-2 rounded-lg transition-colors hover:bg-[var(--surface-2)]"
              style={{ color: 'var(--text-secondary)' }}
              aria-label={`Next project: ${next.title}`}
              title={`${next.title} →`}
            >
              <ChevronRight size={18} />
            </button>
            <button
              ref={closeRef}
              onClick={closeProject}
              className="p-2 rounded-lg transition-colors hover:bg-[var(--surface-2)]"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
          >
            <div className="group relative h-56 sm:h-72 md:h-96 overflow-hidden" style={{ borderBottom: '1px solid var(--border)' }}>
              <ProjectVisual project={project} variant={project.screenshot ? 'feature' : 'modal'} />
            </div>

            <div className="p-6 md:p-10 grid md:grid-cols-[1fr_15rem] gap-8 md:gap-10">
              <div>
                <h2 id="project-modal-title" className="font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
                  {project.title}
                </h2>
                <p className="font-medium mt-1 mb-5" style={{ color: project.accent }}>{project.subtitle}</p>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>

                {project.highlights && (
                  <>
                    <p className="eyebrow mt-8 mb-4">What I built</p>
                    <ul className="space-y-3">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          <Check size={16} className="mt-1 shrink-0" style={{ color: project.accent }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <aside className="space-y-6">
                {project.role && (
                  <div>
                    <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase mb-2" style={{ color: 'var(--text-tertiary)' }}>Role</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{project.role}</p>
                  </div>
                )}
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase mb-2" style={{ color: 'var(--text-tertiary)' }}>Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase mb-2" style={{ color: 'var(--text-tertiary)' }}>Links</p>
                  <ProjectLinks project={project} prominent />
                </div>
              </aside>
            </div>

            {project.gallery && (
              <div className="px-6 md:px-10 pb-8 md:pb-10">
                <div className="pt-8 md:pt-10" style={{ borderTop: '1px solid var(--border)' }}>
                  <ScreenGallery groups={project.gallery} accent={project.accent} />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <p className="hidden md:block text-center pb-5 font-mono text-[0.68rem]" style={{ color: 'var(--text-tertiary)' }}>
          <span className="kbd">←</span> <span className="kbd">→</span> browse projects · <span className="kbd">Esc</span> close
        </p>
      </motion.article>
    </motion.div>
  );
}
