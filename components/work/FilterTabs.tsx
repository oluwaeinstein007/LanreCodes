'use client';

import { motion } from 'framer-motion';

export type FilterValue = 'all' | 'ai' | 'product' | 'open-source' | 'api';

const TABS: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'AI / Agents', value: 'ai' },
  { label: 'Products', value: 'product' },
  { label: 'Open Source', value: 'open-source' },
  { label: 'APIs', value: 'api' },
];

type Props = {
  active: FilterValue;
  onChange: (v: FilterValue) => void;
  counts: Record<FilterValue, number>;
};

export default function FilterTabs({ active, onChange, counts }: Props) {
  return (
    // Scrolls sideways on small screens instead of wrapping into a ragged block.
    <div className="scroll-x -mx-(--gutter) px-(--gutter) md:mx-0 md:px-0">
      <div
        className="inline-flex gap-1 p-1 rounded-2xl"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        role="tablist"
        aria-label="Filter projects"
      >
        {TABS.map((tab) => {
          const isActive = active === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => onChange(tab.value)}
              role="tab"
              aria-selected={isActive}
              className="relative px-3.5 py-2 rounded-xl text-sm font-mono font-medium whitespace-nowrap transition-colors duration-200"
              style={{ color: isActive ? '#fff' : 'var(--text-tertiary)' }}
            >
              {isActive && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'var(--accent)' }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                />
              )}
              <span className="relative z-10">
                {tab.label}
                <span className="ml-1.5 text-[0.68rem] opacity-60">{counts[tab.value]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
