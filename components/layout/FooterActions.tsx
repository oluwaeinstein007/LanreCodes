'use client';

import { ArrowUp, Command } from 'lucide-react';
import { useUI } from '@/lib/useUI';

export default function FooterActions() {
  const setPaletteOpen = useUI((s) => s.setPaletteOpen);

  return (
    <div className="flex md:flex-col items-start gap-2">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)]"
        style={{ border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}
      >
        <ArrowUp size={14} /> Back to top
      </button>
      <button
        onClick={() => setPaletteOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)]"
        style={{ border: '1px solid var(--border-hover)', color: 'var(--text-secondary)' }}
      >
        <Command size={14} /> Quick search
      </button>
    </div>
  );
}
