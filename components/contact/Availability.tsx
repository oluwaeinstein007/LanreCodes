'use client';

import { useEffect, useState } from 'react';
import { Clock, Copy, Download } from 'lucide-react';
import { copyEmail, RESUME_PDF } from '@/lib/useUI';

function lagosTime() {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }).format(now);
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', hour12: false }).format(now));
  return { time, awake: hour >= 8 && hour < 23 };
}

export default function Availability() {
  const [clock, setClock] = useState<{ time: string; awake: boolean } | null>(null);

  useEffect(() => {
    const tick = () => setClock(lagosTime());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card p-6">
      <div className="card-content">
        <div className="flex items-center justify-between gap-4 mb-3">
          <p className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Availability</p>
          <span className="badge badge-live"><span className="dot" />Open</span>
        </div>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
          Open to engineering leadership roles, CTO advisory, AI engineering contracts and speaking
          engagements. I usually reply within 24–48 hours.
        </p>

        <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 mb-4" style={{ background: 'var(--surface-2)' }}>
          <Clock size={15} className="accent-text shrink-0" />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {clock ? (
              <>
                It&apos;s <span className="font-mono font-semibold" style={{ color: 'var(--text-primary)' }}>{clock.time}</span> in Lagos
                <span style={{ color: 'var(--text-tertiary)' }}> · {clock.awake ? 'likely online' : 'probably asleep'}</span>
              </>
            ) : (
              'Based in Lagos, Nigeria (WAT, UTC+1)'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => void copyEmail()}
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)]"
            style={{ border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}
          >
            <Copy size={13} /> Copy email
          </button>
          <a
            href={RESUME_PDF}
            download
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)]"
            style={{ border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}
          >
            <Download size={13} /> Resume PDF
          </a>
        </div>
      </div>
    </div>
  );
}
