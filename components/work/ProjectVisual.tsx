import { Boxes, Cpu, Code2, Server } from 'lucide-react';
import type { Project } from '@/lib/data/projects';

const ICONS = { ai: Cpu, product: Boxes, 'open-source': Code2, api: Server } as const;

type Props = { project: Project; className?: string; variant?: 'card' | 'feature' | 'modal' };

/** Accent glow + faint grid shared by every cover so empty space reads as intentional. */
function Backdrop({ accent }: { accent: string }) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(90% 80% at 50% 0%, ${accent}3d 0%, transparent 62%), radial-gradient(60% 60% at 100% 100%, ${accent}1f 0%, transparent 60%), var(--surface-2)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `linear-gradient(${accent}1c 1px, transparent 1px), linear-gradient(90deg, ${accent}1c 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(75% 75% at 50% 40%, #000 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(75% 75% at 50% 40%, #000 30%, transparent 80%)',
        }}
      />
    </>
  );
}

/**
 * Cover art for a project, in order of preference:
 * real screenshot in a browser frame → designed SVG → generated brand-colour cover.
 * Inside a `.tilt-stage`, the `.tilt-target` frame follows the pointer in 3D.
 */
/** Screenshot that follows the site theme when a light-mode capture exists. */
function Shot({ project }: { project: Project }) {
  const { screenshot, screenshotLight, title } = project;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screenshot}
        alt={`${title} screenshot`}
        loading="lazy"
        decoding="async"
        className={`w-full block ${screenshotLight ? 'shot-dark' : ''}`}
      />
      {screenshotLight && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={screenshotLight} alt={`${title} screenshot`} loading="lazy" decoding="async" className="w-full shot-light" />
      )}
    </>
  );
}

/** A plain phone slab around a mobile screen. */
export function Phone({ src, alt, className = '', glow }: { src: string; alt: string; className?: string; glow?: string }) {
  return (
    <div className={`phone ${className}`} style={glow ? { ['--frame-glow' as string]: glow } : undefined}>
      <div className="phone-body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

/**
 * Cover art for a project, in order of preference:
 * real screenshot in a browser frame (with phones either side when the product has apps)
 * → designed SVG → generated brand-colour cover.
 * Inside a `.tilt-stage`, the `.tilt-target` frame follows the pointer in 3D.
 */
export default function ProjectVisual({ project, className = '', variant = 'card' }: Props) {
  const { screenshot, image, accent, title, category, devices } = project;
  const isCard = variant === 'card';

  if (screenshot && devices && !isCard) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden px-5 pt-5 pb-10 sm:px-8 sm:pt-8 sm:pb-14 ${className}`}>
        <Backdrop accent={accent} />
        <div className="tilt-target device-stack relative w-[74%] sm:w-[76%] lg:w-[82%] max-w-[34rem]">
          <div className="browser relative" style={{ ['--frame-glow' as string]: `${accent}66` }}>
            <div className="browser-bar"><i /><i /><i /></div>
            <Shot project={project} />
          </div>
          <Phone src={devices[0]} alt={`${title} passenger app`} glow={`${accent}55`} className="device-pop absolute w-[22%] -left-[8%] -bottom-[14%] -rotate-3" />
          <Phone src={devices[1]} alt={`${title} driver app`} glow={`${accent}55`} className="device-pop absolute w-[22%] -right-[8%] -bottom-[14%] rotate-3" />
        </div>
      </div>
    );
  }

  if (screenshot) {
    return (
      <div
        className={`relative w-full h-full flex justify-center overflow-hidden ${isCard ? 'items-start pt-8 sm:pt-10' : 'items-center p-5 sm:p-8'} ${className}`}
      >
        <Backdrop accent={accent} />
        <div
          className={`browser tilt-target relative ${isCard ? 'w-[86%] transition-transform duration-700 group-hover:-translate-y-1.5' : 'w-[92%] lg:w-[90%]'}`}
          style={{ ['--frame-glow' as string]: `${accent}66` }}
        >
          <div className="browser-bar"><i /><i /><i /></div>
          <Shot project={project} />
        </div>
      </div>
    );
  }

  if (image && !isCard) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden p-5 sm:p-8 ${className}`}>
        <Backdrop accent={accent} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${title} cover`}
          loading="lazy"
          decoding="async"
          className="tilt-target relative max-h-full max-w-[92%] lg:max-w-[90%] w-auto h-auto rounded-2xl object-contain"
          style={{ border: `1px solid ${accent}44`, boxShadow: `0 40px 90px -30px ${accent}88` }}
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
        decoding="async"
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`}
      />
    );
  }

  const Icon = ICONS[category];
  return (
    <div className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}>
      <Backdrop accent={accent} />
      <div
        className="tilt-target relative flex items-center gap-4 px-6 py-4 rounded-2xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-105"
        style={{ background: 'rgba(0,0,0,0.32)', border: `1px solid ${accent}55`, boxShadow: `0 20px 60px -20px ${accent}88` }}
      >
        <Icon size={28} style={{ color: accent }} />
        <span className="font-display text-2xl font-bold tracking-tight" style={{ color: '#fff' }}>
          {title}
        </span>
      </div>
    </div>
  );
}
