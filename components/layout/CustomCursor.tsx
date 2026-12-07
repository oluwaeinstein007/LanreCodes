'use client';

import { useEffect, useRef } from 'react';
import { useReduceMotionStore } from '@/lib/useReduceMotion';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, label, select, [data-cursor-hover]';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useReduceMotionStore();

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    // Only replace the cursor on devices with a precise, hovering pointer.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const root = document.documentElement;
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId = 0;
    let started = false;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      place(ring, ringX, ringY);
      animId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!started) {
        started = true;
        ringX = mouseX;
        ringY = mouseY;
        root.classList.add('custom-cursor');
        dot.style.opacity = '1';
        ring.style.opacity = '';
        if (!reduceMotion) animId = requestAnimationFrame(tick);
      }
      place(dot, mouseX, mouseY);
      if (reduceMotion) place(ring, mouseX, mouseY);
    };

    // One delegated listener instead of per-element listeners.
    // Elements with data-cursor="View" turn the ring into a labelled pill.
    const label = ring.querySelector<HTMLSpanElement>('.cursor-label');
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const labelled = target?.closest?.('[data-cursor]');
      const hit = !labelled && target?.closest?.(INTERACTIVE);
      if (label && labelled) label.textContent = labelled.getAttribute('data-cursor');
      dot.classList.toggle('hover', !!hit);
      ring.classList.toggle('hover', !!hit);
      dot.classList.toggle('labelled', !!labelled);
      ring.classList.toggle('labelled', !!labelled);
    };

    const onLeaveWindow = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const onEnterWindow = () => {
      if (!started) return;
      dot.style.opacity = '1';
      ring.style.opacity = '';
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onEnterWindow);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onEnterWindow);
      cancelAnimationFrame(animId);
      root.classList.remove('custom-cursor');
    };
  }, [reduceMotion]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" style={{ opacity: 0, left: 0, top: 0 }} />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" style={{ opacity: 0, left: 0, top: 0 }}>
        <span className="cursor-label" />
      </div>
    </>
  );
}
