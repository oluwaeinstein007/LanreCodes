'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import FilterTabs, { type FilterValue } from './FilterTabs';
import ProjectCard from './ProjectCard';
import FeaturedProject from './FeaturedProject';
import ProjectModal from './ProjectModal';
import { projects } from '@/lib/data/projects';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import RailDots from '@/components/ui/RailDots';

const featured = projects.filter((p) => p.featured);

const counts: Record<FilterValue, number> = {
  all: projects.length,
  ai: projects.filter((p) => p.category === 'ai').length,
  product: projects.filter((p) => p.category === 'product').length,
  'open-source': projects.filter((p) => p.category === 'open-source').length,
  api: projects.filter((p) => p.category === 'api').length,
};

/** Cards shown on desktop before "Show all" (mobile swipes through everything). */
const INITIAL = 6;

export default function ProjectGrid() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [expanded, setExpanded] = useState(false);
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const hiddenCount = Math.max(0, shown.length - INITIAL);

  const railRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
  // Pin cards on any screen tall enough to show a whole one; very short viewports just scroll.
  // Kept well under a phone's height so the URL bar showing/hiding never flips it mid-scroll.
  const sticky = useMediaQuery('(min-height: 620px)');
  const { reduceMotion } = useReduceMotionStore();
  const stacked = sticky && !reduceMotion;

  return (
    <div>
      {/* Case studies — pin and stack on scroll */}
      <div ref={stackRef} className="relative space-y-[10vh] lg:space-y-[14vh] mb-24 md:mb-32">
        {featured.map((p, i) => (
          <FeaturedProject
            key={p.id}
            project={p}
            index={i}
            total={featured.length}
            progress={scrollYProgress}
            sticky={sticky}
            stacked={stacked}
          />
        ))}
      </div>

      {/* All work */}
      <div className="flex flex-col gap-6 mb-8">
        <div>
          <p className="eyebrow mb-3">All work</p>
          <h3 className="font-display text-2xl md:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Products, agents, APIs &amp; open source
          </h3>
          <p className="mt-2 text-sm md:text-base" style={{ color: 'var(--text-secondary)' }}>
            {projects.length} projects · tap any card for the full story.
          </p>
        </div>
        <FilterTabs
          active={filter}
          onChange={(v) => {
            setFilter(v);
            setExpanded(false);
            railRef.current?.scrollTo({ left: 0 });
          }}
          counts={counts}
        />
      </div>

      {/* Swipe carousel below md, grid above */}
      <motion.div
        ref={railRef}
        layout
        layoutScroll
        className="work-rail relative flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory -mx-(--gutter) px-(--gutter) md:mx-0 md:px-0 py-1 md:py-0"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className={`w-[84%] max-w-[22rem] sm:w-[60%] md:max-w-none md:w-auto shrink-0 snap-start ${!expanded && i >= INITIAL ? 'md:hidden' : ''}`}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <RailDots key={filter} rail={railRef} count={shown.length} label="Projects" className="md:hidden" />

      {hiddenCount > 0 && (
        <div className="hidden md:flex justify-center mt-10">
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-mono text-sm font-medium transition-colors hover:border-[var(--accent)]"
            style={{ background: 'var(--surface)', border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}
          >
            {expanded ? 'Show fewer' : `Show all ${shown.length} projects`}
            <ChevronDown size={16} style={{ transform: expanded ? 'rotate(180deg)' : undefined, transition: 'transform .3s' }} />
          </button>
        </div>
      )}

      <ProjectModal />
    </div>
  );
}
