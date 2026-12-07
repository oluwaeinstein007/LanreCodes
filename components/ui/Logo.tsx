/**
 * Brand mark: a geometric "L" with the dot from "Lanre." — same glyph as the favicon
 * (scripts/brand/mark.svg), but the tile follows the visitor's accent colour.
 */
export function LogoMark({ size = 30, className = '' }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`logo-mark inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.24 }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <path d="M17 14.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3V40h16a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3z" fill="#fff" />
        <circle className="logo-dot" cx="43" cy="20.5" r="6" fill="#fff" />
      </svg>
    </span>
  );
}

export default function Logo({ size = 30, textClass = 'text-xl' }: { size?: number; textClass?: string }) {
  return (
    <span className="group/logo inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className={`font-display font-bold tracking-tight ${textClass}`} style={{ color: 'var(--text-primary)' }}>
        Lanre<span className="accent-text">.</span>
      </span>
    </span>
  );
}
