/**
 * Faint masked grid used behind the hero and mobile menu.
 * Layout-critical properties are Tailwind utilities / inline styles so the backdrop can never
 * fall into normal flow if a custom stylesheet rule fails to load.
 */
export default function GridBackdrop({ className = '' }: { className?: string }) {
  const mask = 'radial-gradient(ellipse 75% 65% at 50% 35%, #000 25%, transparent 75%)';
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(var(--grid-line, rgba(255,255,255,0.045)) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line, rgba(255,255,255,0.045)) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
