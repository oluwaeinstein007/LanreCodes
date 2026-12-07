'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { timeline } from '@/lib/data/timeline';

const VISIBLE = 5;

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "April 2025 – August 2026" → "1 yr 5 mos" (inclusive of both months). */
function duration(period: string): string | null {
  const [from, to] = period.split('–').map((p) => p.trim().toLowerCase());
  const parse = (s: string) => {
    if (s === 'present') {
      const now = new Date();
      return now.getFullYear() * 12 + now.getMonth();
    }
    const [m, y] = s.split(/\s+/);
    const mi = MONTHS.indexOf(m);
    return mi < 0 || !y ? null : Number(y) * 12 + mi;
  };
  const a = from ? parse(from) : null;
  const b = to ? parse(to) : null;
  if (a === null || b === null || b < a) return null;
  const total = b - a + 1;
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  return [yrs && `${yrs} yr${yrs > 1 ? 's' : ''}`, mos && `${mos} mo${mos > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}

/** "September 2026 – December 2026" → "Sep 2026 – Dec 2026" for narrow screens. */
function shortPeriod(period: string): string {
  return period.replace(/\b([A-Z][a-z]{2})[a-z]+(?= \d{4})/g, '$1');
}

function Monogram({ name, current }: { name: string; current?: boolean }) {
  const initials = name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl text-xs sm:text-sm flex items-center justify-center font-display font-bold shrink-0 relative z-[1]"
      style={{
        background: current ? 'var(--accent)' : 'var(--surface-2)',
        color: current ? '#fff' : 'var(--text-secondary)',
        border: '1px solid var(--border-hover)',
        boxShadow: current ? '0 0 24px var(--accent-glow)' : undefined,
      }}
    >
      {initials}
    </div>
  );
}

export default function Timeline() {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? timeline : timeline.slice(0, VISIBLE);

  return (
    <div className="relative">
      {/* Rail */}
      <div className="absolute left-[1.1rem] sm:left-[1.35rem] top-2 bottom-2 w-px" style={{ background: 'linear-gradient(var(--accent), var(--border-hover) 30%, transparent)' }} />

      <ol className="space-y-6">
        <AnimatePresence initial={false}>
          {shown.map((entry, i) => (
            <motion.li
              key={`${entry.company}-${entry.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-[2.25rem_1fr] sm:grid-cols-[2.75rem_1fr] gap-3 sm:gap-5"
            >
              <Monogram name={entry.company} current={entry.current} />

              <div className="card p-4 sm:p-6 md:p-7">
                <div className="card-content">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 mb-1">
                    <div className="min-w-0">
                      {/* Phones: role, then company on its own line. Wider: "Role · Company" */}
                      <h3 className="font-display font-bold text-[1.05rem] sm:text-xl leading-snug sm:leading-tight" style={{ color: 'var(--text-primary)' }}>
                        <span className="block sm:inline">{entry.role}</span>
                        <span className="hidden sm:inline" style={{ color: 'var(--text-tertiary)' }}> · </span>
                        {entry.url ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 mt-0.5 sm:mt-0 text-[0.95rem] sm:text-[length:inherit] underline-offset-4 decoration-1 hover:underline"
                            style={{ color: 'var(--accent)' }}
                          >
                            {entry.company}
                            <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="block sm:inline mt-0.5 sm:mt-0 text-[0.95rem] sm:text-[length:inherit]" style={{ color: 'var(--accent)' }}>{entry.company}</span>
                        )}
                      </h3>
                      <div className="font-mono text-xs mt-2 space-y-1 sm:space-y-0" style={{ color: 'var(--text-tertiary)' }}>
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:inline">
                          <span className="whitespace-nowrap sm:hidden">{shortPeriod(entry.period)}</span>
                          <span className="hidden sm:inline">{entry.period}</span>
                          {duration(entry.period) && (
                            <span
                              className="whitespace-nowrap rounded-md px-1.5 py-px text-[0.68rem] sm:ml-2"
                              style={{ color: 'var(--accent)', background: 'var(--accent-muted)' }}
                            >
                              {duration(entry.period)}
                            </span>
                          )}
                        </p>
                        <p className="sm:inline">
                          <span className="hidden sm:inline"> · </span>
                          {entry.location} · {entry.industry}
                        </p>
                      </div>
                    </div>
                    {entry.current && (
                      <span className="badge badge-live order-first sm:order-none"><span className="dot" />Current</span>
                    )}
                  </div>

                  <ul className="space-y-2 mt-4 mb-5">
                    {entry.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span className="accent-text mt-0.5 shrink-0">▹</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {entry.stack.slice(0, 7).map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      {timeline.length > VISIBLE && (
        <div className="mt-8 pl-[2.9rem] sm:pl-[4.25rem]">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-mono text-sm font-medium"
            style={{ background: 'var(--surface)', border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}
            aria-expanded={expanded}
          >
            {expanded ? 'Show fewer roles' : `Show ${timeline.length - VISIBLE} earlier roles`}
            <ChevronDown size={16} style={{ transform: expanded ? 'rotate(180deg)' : undefined, transition: 'transform .3s' }} />
          </button>
        </div>
      )}
    </div>
  );
}
