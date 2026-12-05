const ITEMS = [
  'Laravel', 'TypeScript', 'Next.js', 'PostgreSQL', 'Redis', 'Flutter', 'Node.js', 'NestJS',
  'Docker', 'AWS', 'Gemini', 'Claude', 'MCP', 'Qdrant', 'Kafka', 'Terraform', 'BullMQ', 'WebSockets',
];

export default function TechMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative z-10 py-6 border-y"
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      aria-hidden="true"
    >
      <div className="marquee">
        <div className="marquee-track">
          {row.map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-3 font-mono text-sm whitespace-nowrap" style={{ color: 'var(--text-tertiary)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
