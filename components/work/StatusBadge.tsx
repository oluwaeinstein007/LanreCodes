import type { ProjectStatus } from '@/lib/data/projects';

const META: Record<ProjectStatus, { label: string; cls: string }> = {
  live: { label: 'Live', cls: 'badge-live' },
  building: { label: 'In development', cls: 'badge-building' },
  shipped: { label: 'Shipped', cls: 'badge-shipped' },
  'open-source': { label: 'Open source', cls: 'badge-oss' },
};

export default function StatusBadge({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  const { label, cls } = META[status];
  return (
    <span className={`badge ${cls} ${className}`}>
      <span className="dot" />
      {label}
    </span>
  );
}
