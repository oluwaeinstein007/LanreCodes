import { ArrowUpRight, Github, Package } from 'lucide-react';
import type { Project } from '@/lib/data/projects';

/** `compact` shows GitHub / npm as icon buttons so a card footer stays on one line. */
type Props = { project: Project; prominent?: boolean; compact?: boolean };

export default function ProjectLinks({ project, prominent = false, compact = false }: Props) {
  const { liveUrl, githubUrl, npmUrl, accent, title } = project;
  const base =
    'inline-flex items-center gap-1.5 rounded-lg font-mono text-xs font-medium transition-all duration-200 px-3 py-1.5 hover:brightness-110';
  const iconOnly = compact && !!liveUrl;

  if (!liveUrl && !githubUrl && !npmUrl) {
    return (
      <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
        Private codebase
      </span>
    );
  }

  // Cards open a detail view on click; links inside them should just follow the link.
  return (
    <div className={`relative z-10 flex items-center gap-2 ${compact ? 'flex-nowrap' : 'flex-wrap'}`} onClick={(e) => e.stopPropagation()}>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${title}`}
          className={base}
          style={{
            background: prominent ? accent : `${accent}22`,
            color: prominent ? '#04130b' : accent,
            border: `1px solid ${accent}66`,
          }}
        >
          Visit site <ArrowUpRight size={13} />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on GitHub`}
          title={iconOnly ? 'GitHub' : undefined}
          className={`${base} ${iconOnly ? '!px-2' : ''}`}
          style={{ background: 'var(--surface-2)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
        >
          <Github size={13} /> {!iconOnly && 'GitHub'}
        </a>
      )}
      {npmUrl && (
        <a
          href={npmUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on npm`}
          title={compact ? 'npm' : undefined}
          className={`${base} ${compact ? '!px-2' : ''}`}
          style={{ background: 'var(--surface-2)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
        >
          <Package size={13} /> {!compact && 'npm'}
        </a>
      )}
    </div>
  );
}
