import { Boxes, Cpu, Code2, Server } from 'lucide-react';
import type { Project } from '@/lib/data/projects';

const ICONS = { ai: Cpu, product: Boxes, 'open-source': Code2, api: Server } as const;

type Props = { project: Project; className?: string; variant?: 'card' | 'feature' | 'modal' };

/**
 * Cover art for a project, in order of preference:
 * real screenshot in a browser frame → designed SVG → generated brand-colour cover.
 */
export default function ProjectVisual({ project, className = '', variant = 'card' }: Props) {
  const { screenshot, image, accent, title, category } = project;

  if (screenshot) {
    return (
      <div
        className={`relative w-full h-full flex overflow-hidden ${variant === 'card' ? 'items-start justify-center pt-12' : 'items-center justify-center'} ${className}`}
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, ${accent}33 0%, transparent 60%), var(--surface-2)`,
        }}
      >
        <div
          className={`browser w-[88%] transition-transform duration-700 ease-out ${variant === 'card' ? 'group-hover:-translate-y-1' : 'translate-y-[6%] group-hover:translate-y-[2%]'}`}
          style={{ ['--frame-glow' as string]: `${accent}55` }}
        >
          <div className="browser-bar"><i /><i /><i /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={screenshot} alt={`${title} screenshot`} loading="lazy" className="w-full block" />
        </div>
      </div>
    );
  }

  if (image && variant === 'modal') {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center overflow-hidden p-4 md:p-6 ${className}`}
        style={{ background: `radial-gradient(110% 90% at 50% 0%, ${accent}2e 0%, transparent 60%), var(--surface-2)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${title} cover`}
          className="max-h-full max-w-full w-auto h-auto rounded-xl object-contain"
          style={{ border: `1px solid ${accent}44` }}
        />
      </div>
    );
  }

  if (image && variant === 'feature') {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center overflow-hidden p-6 md:p-10 ${className}`}
        style={{
          background: `radial-gradient(110% 90% at 50% 0%, ${accent}2e 0%, transparent 60%), var(--surface-2)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${title} cover`}
          loading="lazy"
          className="w-full rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]"
          style={{ border: `1px solid ${accent}44`, boxShadow: `0 30px 80px -30px ${accent}66` }}
        />
      </div>
    );
  }

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={`${title} cover`}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`}
      />
    );
  }

  const Icon = ICONS[category];
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(90% 120% at 15% 0%, ${accent}55 0%, transparent 60%), radial-gradient(80% 100% at 100% 100%, ${accent}33 0%, transparent 55%), var(--surface-2)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `linear-gradient(${accent}55 1px, transparent 1px), linear-gradient(90deg, ${accent}55 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(70% 70% at 50% 50%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 50% 50%, #000, transparent)',
        }}
      />
      <div
        className="relative flex items-center gap-4 px-6 py-4 rounded-2xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-105"
        style={{ background: 'rgba(0,0,0,0.28)', border: `1px solid ${accent}55` }}
      >
        <Icon size={28} style={{ color: accent }} />
        <span className="font-display text-2xl font-bold tracking-tight" style={{ color: '#fff' }}>
          {title}
        </span>
      </div>
    </div>
  );
}
