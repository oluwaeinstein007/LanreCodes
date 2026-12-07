'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Screen, ScreenGroup } from '@/lib/data/projects';
import { Phone } from './ProjectVisual';

type Props = { groups: ScreenGroup[]; accent: string };

/**
 * Product screens grouped by app (dashboard, passenger, driver…).
 * Clicking any screen opens a lightbox that steps through every screen across all groups.
 */
export default function ScreenGallery({ groups, accent }: Props) {
  const all = groups.flatMap((g) => g.screens.map((s) => ({ ...s, group: g.title, kind: g.kind })));
  const [open, setOpen] = useState<number | null>(null);

  // Capture phase + stopPropagation so ←/→/Esc drive the lightbox, not the project modal underneath.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (!['Escape', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.stopPropagation();
      if (e.key === 'Escape') setOpen(null);
      else setOpen((i) => (i === null ? i : (i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length));
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, all.length]);

  // Index of each group's first screen in the flat lightbox list.
  const starts = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.screens.length, 0));
  const current = open === null ? null : all[open];

  return (
    <div className="space-y-8">
      {groups.map((g, gi) => {
        const start = starts[gi];
        return (
          <section key={g.title}>
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <p className="eyebrow">{g.title}</p>
              <span className="font-mono text-[0.68rem]" style={{ color: 'var(--text-tertiary)' }}>
                {g.screens.length} screens
              </span>
            </div>

            {g.kind === 'desktop' ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {g.screens.map((s, i) => (
                  <button
                    key={s.src}
                    onClick={() => setOpen(start + i)}
                    className="group/shot text-left"
                    aria-label={`Enlarge: ${s.caption}`}
                    data-cursor="Zoom"
                  >
                    <div className="browser relative transition-transform duration-500 group-hover/shot:-translate-y-1" style={{ ['--frame-glow' as string]: `${accent}44` }}>
                      <div className="browser-bar"><i /><i /><i /></div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt={s.alt} loading="lazy" decoding="async" className="w-full block" />
                      <ZoomHint />
                    </div>
                    <Caption text={s.caption} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="work-rail flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:justify-center md:overflow-visible">
                {g.screens.map((s, i) => (
                  <button
                    key={s.src}
                    onClick={() => setOpen(start + i)}
                    className="group/shot relative shrink-0 w-[38%] sm:w-[30%] md:w-[calc(25%-0.75rem)] snap-start text-left"
                    aria-label={`Enlarge: ${s.caption}`}
                    data-cursor="Zoom"
                  >
                    <div className="relative transition-transform duration-500 group-hover/shot:-translate-y-1">
                      <Phone src={s.src} alt={s.alt} glow={`${accent}44`} />
                      <ZoomHint />
                    </div>
                    <Caption text={s.caption} center />
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* Portalled: the modal panel is transformed, which would trap a fixed overlay inside it */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {current && open !== null && (
              <Lightbox
                key="lightbox"
                screen={current}
                position={`${open + 1} / ${all.length}`}
                accent={accent}
                onClose={() => setOpen(null)}
                onStep={(d) => setOpen((open + d + all.length) % all.length)}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

function Caption({ text, center }: { text: string; center?: boolean }) {
  return (
    <p className={`mt-3 font-mono text-[0.72rem] ${center ? 'text-center' : ''}`} style={{ color: 'var(--text-secondary)' }}>
      {text}
    </p>
  );
}

function ZoomHint() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-2 right-2 p-1.5 rounded-full opacity-0 group-hover/shot:opacity-100 transition-opacity"
      style={{ background: 'rgba(0,0,0,0.55)', color: '#fff' }}
    >
      <Maximize2 size={12} />
    </span>
  );
}

type LightboxProps = {
  screen: Screen & { group: string; kind: ScreenGroup['kind'] };
  position: string;
  accent: string;
  onClose: () => void;
  onStep: (delta: number) => void;
};

function Lightbox({ screen, position, accent, onClose, onStep }: LightboxProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${screen.group}: ${screen.caption}`}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        aria-label="Close screen"
        autoFocus
      >
        <X size={20} />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screen.src}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center min-h-0"
          onClick={(e) => e.stopPropagation()}
        >
          {screen.kind === 'mobile' ? (
            <div className="h-[74dvh] max-w-[86vw] aspect-[331/696]">
              <Phone src={screen.src} alt={screen.alt} glow={`${accent}66`} />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={screen.src}
              alt={screen.alt}
              className="max-h-[78dvh] max-w-[94vw] w-auto rounded-xl shadow-2xl"
              style={{ border: '1px solid rgba(255,255,255,0.12)' }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex items-center gap-4 text-white" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => onStep(-1)} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Previous screen">
          <ChevronLeft size={20} />
        </button>
        <div className="text-center min-w-[11rem]">
          <p className="text-sm font-medium">{screen.caption}</p>
          <p className="font-mono text-[0.68rem] text-white/55 mt-0.5">
            {screen.group} · {position}
          </p>
        </div>
        <button onClick={() => onStep(1)} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Next screen">
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
