import { useCallback } from 'react';

/**
 * Pointer-driven 3D tilt. Writes --rx/--ry (degrees) and --mx/--my (px, for the spotlight)
 * onto the element; the `.tilt` class in globals.css turns them into a perspective transform.
 * Mouse only — touch keeps the element flat so scrolling never jitters it.
 */
export function useTilt(max = 6) {
  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      if (e.pointerType !== 'mouse' || document.documentElement.dataset.reduceMotion === 'true') return;
      el.style.setProperty('--ry', `${((x / r.width) - 0.5) * max * 2}deg`);
      el.style.setProperty('--rx', `${(0.5 - y / r.height) * max * 2}deg`);
    },
    [max]
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }, []);

  return { onPointerMove, onPointerLeave };
}
