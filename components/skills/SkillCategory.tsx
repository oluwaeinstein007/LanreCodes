'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Cloud, Code2, Database, Network, Users } from 'lucide-react';
import type { SkillCategory as SkillCategoryType, SkillLevel } from '@/lib/data/skills';
import { useSpotlight } from '@/lib/useSpotlight';

const LEVEL_STEPS: Record<SkillLevel, number> = { Expert: 3, Proficient: 2, Familiar: 1 };

const ICONS: Record<string, typeof Code2> = {
  'Languages & Frameworks': Code2,
  'AI & Data': Brain,
  'Cloud & DevOps': Cloud,
  Databases: Database,
  'System Design & Architecture': Network,
  'Leadership & Process': Users,
};

type Props = { category: SkillCategoryType; delay?: number; highlight: SkillLevel | null };

export default function SkillCategory({ category, delay = 0, highlight }: Props) {
  const onMove = useSpotlight();
  const Icon = ICONS[category.category] ?? Code2;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={onMove}
      className={`card p-5 sm:p-6 ${inView ? 'fill-in' : ''}`}
      style={{ borderRadius: '1.25rem' }}
    >
      <div className="card-content">
        <div className="flex items-center gap-3 mb-5">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--accent-muted)', color: 'var(--accent)' }}
          >
            <Icon size={17} />
          </span>
          <h3 className="font-display font-bold text-lg leading-tight" style={{ color: 'var(--text-primary)' }}>
            {category.category}
          </h3>
        </div>

        <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
          {category.skills.map((skill, row) => {
            const steps = LEVEL_STEPS[skill.level];
            const dim = highlight !== null && highlight !== skill.level;
            return (
              <li
                key={skill.name}
                className="flex items-center justify-between gap-4 py-2.5 transition-opacity duration-300"
                style={{ borderColor: 'var(--border)', opacity: dim ? 0.28 : 1 }}
              >
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {skill.name}
                </span>
                <span className={`level-dots lvl-${steps} shrink-0`} title={skill.level} role="img" aria-label={skill.level}>
                  {[1, 2, 3].map((n) => (
                    <i
                      key={n}
                      className={n <= steps ? 'on' : undefined}
                      style={{ ['--d' as string]: `${row * 70 + n * 110}ms` }}
                    />
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}
