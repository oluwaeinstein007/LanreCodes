'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FilterTabs, { type FilterValue } from './FilterTabs';
import ProjectCard from './ProjectCard';
import FeaturedProject from './FeaturedProject';
import ProjectModal from './ProjectModal';
import { projects } from '@/lib/data/projects';

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

const counts: Record<FilterValue, number> = {
  all: others.length,
  ai: projects.filter((p) => p.category === 'ai').length,
  product: projects.filter((p) => p.category === 'product').length,
  'open-source': projects.filter((p) => p.category === 'open-source').length,
  api: projects.filter((p) => p.category === 'api').length,
};

export default function ProjectGrid() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const shown = filter === 'all' ? others : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* Case studies */}
      <div className="space-y-8 md:space-y-10 mb-20">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* More work */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
        <div>
          <p className="eyebrow mb-3">More work</p>
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Agents, APIs &amp; open source
          </h3>
        </div>
        <FilterTabs active={filter} onChange={setFilter} counts={counts} />
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal />
    </div>
  );
}
