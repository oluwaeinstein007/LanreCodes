'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
  ArrowRight, Briefcase, Code2, Copy, CornerDownLeft, Download, FileText, FolderGit2,
  Gamepad2, Github, Home, Linkedin, Mail, Palette, Search, SunMoon, Twitter, User, Wrench,
} from 'lucide-react';
import { useUI, copyEmail, RESUME_PDF } from '@/lib/useUI';
import { scrollToSection } from '@/lib/scrollToSection';
import { projects } from '@/lib/data/projects';
import { SOCIAL } from '@/lib/data/social';
import { ACCENT_COLORS, useAccentColor } from '@/lib/useAccentColor';

type Command = {
  id: string;
  group: 'Navigate' | 'Projects' | 'Actions' | 'Elsewhere';
  label: string;
  hint?: string;
  icon: typeof Home;
  keywords?: string;
  run: () => void;
};

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen } = useUI();

  // Global shortcut: ⌘K / Ctrl+K toggles, "/" opens when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(!useUI.getState().paletteOpen);
      } else if (e.key === '/' && !typing && !useUI.getState().paletteOpen) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setPaletteOpen]);

  return <AnimatePresence>{paletteOpen && <PaletteDialog key="palette" />}</AnimatePresence>;
}

/** Mounted only while open, so the query and selection start fresh every time. */
function PaletteDialog() {
  const { setPaletteOpen, openProject } = useUI();
  const { resolvedTheme, setTheme } = useTheme();
  const { accent, setAccent } = useAccentColor();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const restoreFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      restoreFocus?.focus?.();
    };
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => scrollToSection(id);
    const open = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer');
    const nextAccent = ACCENT_COLORS[(ACCENT_COLORS.findIndex((c) => c.name === accent.name) + 1) % ACCENT_COLORS.length];

    return [
      { id: 'nav-hero', group: 'Navigate', label: 'Home', icon: Home, run: go('hero') },
      { id: 'nav-about', group: 'Navigate', label: 'About', icon: User, keywords: 'bio who', run: go('about') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience', icon: Briefcase, keywords: 'career jobs timeline', run: go('experience') },
      { id: 'nav-work', group: 'Navigate', label: 'Work', icon: FolderGit2, keywords: 'projects portfolio', run: go('work') },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills', icon: Wrench, keywords: 'stack tools', run: go('skills') },
      { id: 'nav-play', group: 'Navigate', label: 'Play: Scale the Stack', icon: Gamepad2, keywords: 'game fun 3d stack break', run: go('play') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', icon: Mail, keywords: 'hire message', run: go('contact') },
      ...projects.map<Command>((p) => ({
        id: `project-${p.id}`,
        group: 'Projects',
        label: p.title,
        hint: p.subtitle,
        icon: Code2,
        keywords: `${p.tags.join(' ')} ${p.subtitle}`,
        run: () => {
          if (document.getElementById('work')) openProject(p.id);
          else window.location.href = `/#work`;
        },
      })),
      { id: 'act-resume', group: 'Actions', label: 'View resume', icon: FileText, keywords: 'cv', run: () => { window.location.href = '/resume'; } },
      { id: 'act-download', group: 'Actions', label: 'Download resume (PDF)', icon: Download, keywords: 'cv pdf', run: () => { window.location.href = RESUME_PDF; } },
      { id: 'act-copy', group: 'Actions', label: 'Copy email address', icon: Copy, keywords: 'mail contact', run: () => { void copyEmail(); } },
      {
        id: 'act-theme', group: 'Actions',
        label: `Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`,
        icon: SunMoon, keywords: 'theme dark light',
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'act-accent', group: 'Actions', label: `Change accent to ${nextAccent.label}`,
        icon: Palette, keywords: 'colour color theme', run: () => setAccent(nextAccent),
      },
      { id: 'out-gh', group: 'Elsewhere', label: 'GitHub', hint: SOCIAL.github.handle, icon: Github, run: open(SOCIAL.github.href) },
      { id: 'out-li', group: 'Elsewhere', label: 'LinkedIn', hint: SOCIAL.linkedin.handle, icon: Linkedin, run: open(SOCIAL.linkedin.href) },
      { id: 'out-x', group: 'Elsewhere', label: 'X / Twitter', hint: SOCIAL.x.handle, icon: Twitter, run: open(SOCIAL.x.href) },
    ];
  }, [accent.name, openProject, resolvedTheme, setAccent, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      let shownProjects = 0;
      return commands.filter((c) => c.group !== 'Projects' || shownProjects++ < 5);
    }
    const terms = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.hint ?? ''} ${c.keywords ?? ''} ${c.group}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    setPaletteOpen(false);
    // Let the dialog close (and body scroll unlock) before navigating.
    setTimeout(c.run, 10);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(filtered[active]);
    } else if (e.key === 'Escape') {
      setPaletteOpen(false);
    }
  };

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
        onClick={() => setPaletteOpen(false)}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: 'var(--surface)', border: '1px solid var(--border-hover)' }}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 px-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search size={18} style={{ color: 'var(--text-tertiary)' }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            placeholder="Search sections, projects, actions…"
            className="flex-1 bg-transparent py-4 text-[0.95rem] outline-none"
            style={{ color: 'var(--text-primary)' }}
            aria-label="Search commands"
            aria-controls="palette-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
          />
          <span className="kbd">Esc</span>
        </div>

        <div ref={listRef} id="palette-list" role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-sm" style={{ color: 'var(--text-tertiary)' }}>
              No results for “{query}”
            </p>
          )}
          {filtered.map((c, i) => {
            const header = c.group !== filtered[i - 1]?.group ? c.group : null;
            const Icon = c.icon;
            const isActive = i === active;
            return (
              <div key={c.id}>
                {header && (
                  <p className="px-3 pt-3 pb-1.5 font-mono text-[0.65rem] tracking-[0.16em] uppercase" style={{ color: 'var(--text-tertiary)' }}>
                    {header}
                  </p>
                )}
                <button
                  id={`cmd-${c.id}`}
                  data-index={i}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(c)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                  style={{ background: isActive ? 'var(--accent-muted)' : 'transparent' }}
                >
                  <Icon size={16} style={{ color: isActive ? 'var(--accent)' : 'var(--text-tertiary)', flexShrink: 0 }} />
                  <span className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{c.label}</span>
                  {c.hint && (
                    <span className="text-xs truncate hidden sm:inline" style={{ color: 'var(--text-tertiary)' }}>{c.hint}</span>
                  )}
                  <span className="ml-auto shrink-0" style={{ color: 'var(--accent)', opacity: isActive ? 1 : 0 }}>
                    {c.group === 'Elsewhere' ? <ArrowRight size={14} /> : <CornerDownLeft size={14} />}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-4 px-4 py-2.5 border-t font-mono text-[0.68rem]" style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}>
          <span className="flex items-center gap-1.5"><span className="kbd">↑</span><span className="kbd">↓</span> navigate</span>
          <span className="flex items-center gap-1.5"><span className="kbd">↵</span> select</span>
          <span className="ml-auto">Lanre<span style={{ color: 'var(--accent)' }}>.</span></span>
        </div>
      </motion.div>
    </motion.div>
  );
}
