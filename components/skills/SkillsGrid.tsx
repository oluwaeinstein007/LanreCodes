'use client';

import { useState } from 'react';
import { skillCategories, type SkillLevel } from '@/lib/data/skills';
import SkillCategory from './SkillCategory';

const LEVELS: { level: SkillLevel; steps: number; note: string }[] = [
  { level: 'Expert', steps: 3, note: 'Production, at scale, for years' },
  { level: 'Proficient', steps: 2, note: 'Shipped real work with it' },
  { level: 'Familiar', steps: 1, note: 'Comfortable, still growing' },
];

const totals = Object.fromEntries(
  LEVELS.map(({ level }) => [level, skillCategories.flatMap((c) => c.skills).filter((s) => s.level === level).length])
) as Record<SkillLevel, number>;

export default function SkillsGrid() {
  const [highlight, setHighlight] = useState<SkillLevel | null>(null);
  // Phones show one category at a time (tabs) instead of six stacked cards.
  const [tab, setTab] = useState(0);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Highlight skills by level">
        <span className="font-mono text-xs mr-1" style={{ color: 'var(--text-tertiary)' }}>Highlight:</span>
        {LEVELS.map(({ level, steps, note }) => {
          const on = highlight === level;
          return (
            <button
              key={level}
              onClick={() => setHighlight(on ? null : level)}
              aria-pressed={on}
              title={note}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors"
              style={{
                background: on ? 'var(--accent-muted)' : 'var(--surface)',
                border: `1px solid ${on ? 'var(--accent)' : 'var(--border)'}`,
                color: on ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <span className={`level-dots static lvl-${steps}`} aria-hidden="true">
                {[1, 2, 3].map((n) => <i key={n} className={n <= steps ? 'on' : undefined} />)}
              </span>
              {level}
              <span style={{ color: 'var(--text-tertiary)' }}>{totals[level]}</span>
            </button>
          );
        })}
      </div>

      <div
        className="md:hidden -mx-(--gutter) px-(--gutter) mb-4 flex gap-2 scroll-x snap-x"
        role="tablist"
        aria-label="Skill categories"
      >
        {skillCategories.map((cat, i) => {
          const on = tab === i;
          return (
            <button
              key={cat.category}
              role="tab"
              aria-selected={on}
              aria-controls={`skills-panel-${i}`}
              onClick={() => setTab(i)}
              className="snap-start shrink-0 rounded-full px-3.5 py-2 font-mono text-xs transition-colors"
              style={{
                background: on ? 'var(--accent)' : 'var(--surface)',
                color: on ? '#fff' : 'var(--text-secondary)',
                border: `1px solid ${on ? 'var(--accent)' : 'var(--border)'}`,
              }}
            >
              {cat.category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {skillCategories.map((cat, i) => (
          // Wrapper carries the responsive visibility: .card is unlayered CSS and would beat `hidden`.
          <div key={cat.category} id={`skills-panel-${i}`} className={tab === i ? 'contents' : 'max-md:hidden contents'}>
            <SkillCategory category={cat} delay={i * 0.06} highlight={highlight} />
          </div>
        ))}
      </div>
    </>
  );
}
