'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { projects } from '@/lib/data/projects';
import { timeline } from '@/lib/data/timeline';
import { skillCategories } from '@/lib/data/skills';
import { SOCIAL } from '@/lib/data/social';
import { ACCENT_COLORS, useAccentColor } from '@/lib/useAccentColor';
import { copyEmail, EMAIL, RESUME_PDF, useUI } from '@/lib/useUI';
import { scrollToSection } from '@/lib/scrollToSection';

type Line = { id: number; kind: 'in' | 'out' | 'err' | 'accent'; text: string };

const COMMANDS: Record<string, string> = {
  help: 'list commands',
  whoami: 'who is Lanre?',
  now: 'what I’m working on',
  projects: 'list projects',
  open: 'open <project> — case study',
  experience: 'recent roles',
  skills: 'core stack',
  contact: 'ways to reach me',
  email: 'copy my email',
  resume: 'open the resume',
  accent: 'accent <colour> — retheme the site',
  theme: 'toggle light / dark',
  goto: 'goto <section> — scroll there',
  play: 'play a tiny 3D stacking game',
  clear: 'clear the screen',
};

const SECTIONS = ['about', 'experience', 'work', 'skills', 'play', 'contact'];

let nextId = 0;
const line = (kind: Line['kind'], text: string): Line => ({ id: nextId++, kind, text });

const WELCOME: Line[] = [
  line('accent', 'lanre-os v6.0 — interactive profile'),
  line('out', 'Type `help` to see what I can do. Try `open anthyx` or `accent violet`.'),
  line('in', 'whoami'),
  line('accent', 'Sanni Olanrewaju (Lanre) — Engineering Lead · CTO · AI Engineer'),
  line('out', '7+ years across fintech, mobility, travel and AI. Lagos, Nigeria (WAT).'),
  line('in', 'now'),
  line('out', '▹ Founder & CEO @ Anthyx'),
  line('out', '▹ Chief Technology Officer @ Travel Avatar'),
];

/** A tiny shell over the portfolio data: tab completion, history (↑/↓) and real actions. */
export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const setAccent = useAccentColor((s) => s.setAccent);
  const openProject = useUI((s) => s.openProject);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const findProject = (q: string) => {
    const k = q.toLowerCase().replace(/[^a-z0-9]/g, '');
    return projects.find((p) => p.id === k || p.title.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(k));
  };

  const exec = (raw: string): Line[] => {
    const [cmd = '', ...args] = raw.trim().split(/\s+/);
    const arg = args.join(' ');
    switch (cmd.toLowerCase()) {
      case '':
        return [];
      case 'help':
      case 'ls':
        return Object.entries(COMMANDS).map(([c, d]) => line('out', `${c.padEnd(11)} ${d}`));
      case 'whoami':
        return [
          line('accent', 'Sanni Olanrewaju (Lanre) — Engineering Lead · CTO · AI Engineer'),
          line('out', '7+ years across fintech, mobility, travel and AI. Lagos, Nigeria (WAT).'),
        ];
      case 'now':
        return timeline.filter((t) => t.current).map((t) => line('out', `▹ ${t.role} @ ${t.company}`));
      case 'projects':
        return projects.map((p) => line('out', `${p.id.padEnd(11)} ${p.subtitle}`));
      case 'open': {
        if (!arg) return [line('err', 'usage: open <project>   (see `projects`)')];
        const p = findProject(arg);
        if (!p) return [line('err', `no project matching "${arg}"`)];
        setTimeout(() => openProject(p.id), 250);
        return [line('accent', `opening ${p.title}…`)];
      }
      case 'experience':
        return timeline.slice(0, 5).map((t) => line('out', `${t.period.padEnd(26)} ${t.role} @ ${t.company}`));
      case 'skills':
        return skillCategories.slice(0, 4).map((c) =>
          line('out', `${c.category}: ${c.skills.filter((s) => s.level === 'Expert').map((s) => s.name).join(', ') || c.skills[0].name}`)
        );
      case 'contact':
      case 'social':
        return [
          line('out', `email     ${EMAIL}`),
          ...(['github', 'linkedin', 'x'] as const).map((k) => line('out', `${k.padEnd(9)} ${SOCIAL[k].href}`)),
        ];
      case 'email':
        void copyEmail();
        return [line('accent', `copied ${EMAIL} to clipboard`)];
      case 'resume':
      case 'cv':
        window.open(arg === 'pdf' ? RESUME_PDF : '/resume', '_blank', 'noopener');
        return [line('accent', 'opening resume in a new tab…')];
      case 'theme': {
        const next = resolvedTheme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        return [line('accent', `switched to ${next} mode`)];
      }
      case 'accent':
      case 'color':
      case 'colour': {
        const names = ACCENT_COLORS.map((c) => c.name);
        const c = ACCENT_COLORS.find((x) => x.name === arg.toLowerCase());
        if (!c) return [line('out', `available: ${names.join(', ')}`)];
        setAccent(c);
        return [line('accent', `accent set to ${c.label}`)];
      }
      case 'goto':
      case 'cd': {
        const id = SECTIONS.find((s) => s.startsWith(arg.toLowerCase().replace(/^[#/]/, '')));
        if (!arg || !id) return [line('out', `sections: ${SECTIONS.join(', ')}`)];
        setTimeout(() => scrollToSection(id), 150);
        return [line('accent', `→ ${id}`)];
      }
      case 'play':
      case 'game':
        setTimeout(() => scrollToSection('play'), 150);
        return [line('accent', '→ loading Scale the Stack… press space to drop each layer')];
      case 'sudo':
        if (/hire/.test(arg)) {
          setTimeout(() => scrollToSection('contact'), 400);
          return [line('accent', 'permission granted ✓  taking you to the contact form…')];
        }
        return [line('err', 'nice try. (hint: sudo hire-me)')];
      case 'date':
        return [line('out', new Date().toString())];
      case 'echo':
        return [line('out', arg)];
      case 'clear':
        setLines([]);
        return [];
      default:
        return [line('err', `command not found: ${cmd}. Type \`help\`.`)];
    }
  };

  const submit = () => {
    const input = value;
    const out = exec(input);
    if (input.trim().toLowerCase() !== 'clear') {
      setLines((prev) => [...prev, line('in', input), ...out].slice(-80));
    }
    if (input.trim()) setHistory((h) => [input, ...h].slice(0, 30));
    setCursor(-1);
    setValue('');
  };

  const complete = () => {
    const parts = value.split(/\s+/);
    if (parts.length === 1) {
      const hit = Object.keys(COMMANDS).filter((c) => c.startsWith(parts[0].toLowerCase()));
      if (hit.length === 1) setValue(`${hit[0]} `);
      else if (hit.length > 1) setLines((prev) => [...prev, line('out', hit.join('  '))]);
      return;
    }
    const pool =
      parts[0] === 'open' ? projects.map((p) => p.id)
      : parts[0] === 'accent' ? ACCENT_COLORS.map((c) => c.name)
      : parts[0] === 'goto' ? SECTIONS
      : [];
    const hit = pool.filter((x) => x.startsWith(parts[1].toLowerCase()));
    if (hit.length === 1) setValue(`${parts[0]} ${hit[0]}`);
    else if (hit.length > 1) setLines((prev) => [...prev, line('out', hit.join('  '))]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(cursor + 1, history.length - 1);
      if (i >= 0) {
        setCursor(i);
        setValue(history[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = cursor - 1;
      setCursor(Math.max(i, -1));
      setValue(i >= 0 ? history[i] : '');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const color: Record<Line['kind'], string> = {
    in: 'var(--text-primary)',
    out: 'var(--text-secondary)',
    err: '#f87171',
    accent: 'var(--accent)',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="card term flex flex-col h-[22rem] sm:h-[24rem]"
      style={{ borderRadius: '1.25rem', background: 'color-mix(in srgb, var(--bg) 85%, var(--surface))' }}
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="card-content flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[0.7rem]" style={{ color: 'var(--text-tertiary)' }}>lanre@portfolio: ~</span>
        <span className="ml-auto text-[0.65rem] hidden sm:inline" style={{ color: 'var(--text-tertiary)' }}>tab ↹ completes</span>
      </div>

      <div ref={bodyRef} className="card-content flex-1 overflow-y-auto px-4 py-3 space-y-0.5" aria-live="polite">
        {lines.map((l) => (
          <p key={l.id} className="whitespace-pre-wrap break-words" style={{ color: color[l.kind] }}>
            {l.kind === 'in' && <span style={{ color: 'var(--accent)' }}>❯ </span>}
            {l.text}
          </p>
        ))}
        <label className="flex items-center gap-2">
          <span style={{ color: 'var(--accent)' }}>❯</span>
          <span className="sr-only">Terminal command</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            enterKeyHint="send"
            placeholder="type a command…"
            className="flex-1 min-w-0 bg-transparent outline-none text-[16px] sm:text-[0.8rem] placeholder:opacity-40"
            style={{ color: 'var(--text-primary)', caretColor: 'var(--accent)' }}
          />
        </label>
      </div>

      {/* Quick commands for touch users */}
      <div className="card-content flex gap-1.5 px-4 pb-3 overflow-x-auto work-rail">
        {['help', 'whoami', 'projects', 'open anthyx', 'sudo hire-me'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLines((prev) => [...prev, line('in', c), ...exec(c)].slice(-80));
            }}
            className="chip shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            {c}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
