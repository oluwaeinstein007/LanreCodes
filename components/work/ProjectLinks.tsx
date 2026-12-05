import { ArrowUpRight, Github, Package } from 'lucide-react';
import type { Project } from '@/lib/data/projects';

type Props = { project: Project; prominent?: boolean };

export default function ProjectLinks({ project, prominent = false }: Props) {
  const { liveUrl, githubUrl, npmUrl, accent, title } = project;
  const base =
    'inline-flex items-center gap-1.5 rounded-lg font-mono text-xs font-medium transition-all duration-200 px-3 py-1.5';

  if (!liveUrl && !githubUrl && !npmUrl) {
    return (
      <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
        Private codebase
      </span>
    );
  }

  // Cards open a detail view on click; links inside them should just follow the link.
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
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
          className={base}
          style={{ background: 'var(--surface-2)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
        >
          <Github size={13} /> GitHub
        </a>
      )}
      {npmUrl && (
        <a
          href={npmUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on npm`}
          className={base}
          style={{ background: 'var(--surface-2)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
        >
          <Package size={13} /> npm
        </a>
      )}
    </div>
  );
}
