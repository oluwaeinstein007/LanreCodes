'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useUI, type ToastKind } from '@/lib/useUI';

const META: Record<ToastKind, { icon: typeof Info; color: string }> = {
  success: { icon: CheckCircle2, color: '#10b981' },
  error: { icon: XCircle, color: '#ef4444' },
  info: { icon: Info, color: 'var(--accent)' },
};

export default function Toaster() {
  const { toasts, dismissToast } = useUI();

  return (
    <div
      className="fixed z-[80] left-1/2 -translate-x-1/2 bottom-24 md:bottom-8 flex flex-col items-center gap-2 w-[calc(100%-2rem)] max-w-sm pointer-events-none print:hidden"
      aria-live="polite"
      role="status"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const { icon: Icon, color } = META[t.kind];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass pointer-events-auto w-full flex items-start gap-3 rounded-2xl px-4 py-3 shadow-2xl"
            >
              <Icon size={18} style={{ color, flexShrink: 0, marginTop: 2 }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t.title}</p>
                {t.body && (
                  <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>{t.body}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                className="p-1 rounded-md opacity-70 hover:opacity-100"
                style={{ color: 'var(--text-tertiary)' }}
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
