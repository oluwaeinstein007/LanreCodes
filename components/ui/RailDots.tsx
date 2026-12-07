'use client';

import { useEffect, useState, type RefObject } from 'react';

type Props = {
  /** The horizontally scrolling rail; its direct children are the cards. Must be positioned (relative). */
  rail: RefObject<HTMLElement | null>;
  count: number;
  label: string;
  className?: string;
};

/** Position dots under a swipe rail. Follows the scroll and jumps to a card when tapped. */
export default function RailDots({ rail, count, label, className = '' }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const items = Array.from(el.children) as HTMLElement[];
        const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
        let best = 0;
        let dist = Infinity;
        items.forEach((c, i) => {
          const d = Math.abs(c.offsetLeft - pad - el.scrollLeft);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActive(atEnd ? items.length - 1 : best);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rail]);

  const go = (i: number) => {
    const el = rail.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
    el.scrollTo({ left: item.offsetLeft - pad, behavior: 'smooth' });
  };

  const current = Math.min(active, count - 1);

  return (
    <div className={`mt-5 flex items-center justify-center gap-0.5 ${className}`} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => go(i)}
          aria-label={`Show card ${i + 1} of ${count}`}
          aria-current={i === current ? 'true' : undefined}
          className="p-1"
        >
          <span
            className="block h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === current ? '1.25rem' : '0.375rem',
              background: i === current ? 'var(--accent)' : 'var(--border-hover)',
            }}
          />
        </button>
      ))}
    </div>
  );
}
