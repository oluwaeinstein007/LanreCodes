'use client';

import { Suspense, useEffect, useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Billboard, AdaptiveEvents, Preload } from '@react-three/drei';
import { useTheme } from 'next-themes';
import * as THREE from 'three';
import { useAccentColor } from '@/lib/useAccentColor';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import { skillCategories, type SkillLevel } from '@/lib/data/skills';

// Self-hosted so labels render even when the default CDN font is blocked or offline.
const GLOBE_FONT = '/fonts/Geist-Regular.ttf';
const GLOBE_FOV = 40;
const RADIUS = 2.4;
const FIT_HALF_HEIGHT = 2.95; // sphere radius + label overhang
const FIT_HALF_WIDTH = 3.5;
const FIT_HALF_WIDTH_NARROW = 4.3; // phones: labels are relatively wider, so pull back further

/** Globe labels drop parenthetical asides so they stay short enough to read at a glance. */
const shortName = (name: string) =>
  name === 'Server Provisioning & Zero-Downtime Deploys' ? 'Zero-Downtime Deploys' : name.replace(/\s*\(.*\)\s*/, '');

const SKILLS = skillCategories.flatMap((c) => c.skills.map((s) => ({ name: shortName(s.name), level: s.level })));

const LEVEL_COLOR: Record<SkillLevel, string | null> = { Expert: null, Proficient: '#10b981', Familiar: '#8b8b9e' };

const tmp = new THREE.Vector3();

type Label = { name: string; level: SkillLevel; position: THREE.Vector3 };

function SkillTag({
  label,
  color,
  fontSize,
  hovered,
  onHover,
  textRef,
}: {
  label: Label;
  color: string;
  fontSize: number;
  hovered: boolean;
  onHover: (name: string | null) => void;
  textRef: (el: THREE.Mesh | null) => void;
}) {
  return (
    <Billboard position={label.position}>
      <Text
        ref={textRef}
        font={GLOBE_FONT}
        fontSize={fontSize}
        color={hovered ? '#ffffff' : color}
        outlineWidth={hovered ? fontSize * 0.5 : 0}
        outlineColor={color}
        outlineOpacity={hovered ? 0.35 : 0}
        anchorX="center"
        anchorY="middle"
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(label.name);
        }}
        onPointerOut={() => onHover(null)}
      >
        {label.name}
      </Text>
    </Billboard>
  );
}

function Globe({ dragRef }: { dragRef: React.RefObject<{ active: boolean; dx: number; dy: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const textRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const { reduceMotion } = useReduceMotionStore();
  const { accent } = useAccentColor();
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === 'light';
  const wire = light ? '#000000' : '#ffffff';
  // The camera pulls back on small canvases, so labels need to grow to stay legible.
  const canvasWidth = useThree((st) => st.size.width);
  const fontSize = canvasWidth < 600 ? 0.25 : 0.21;

  const labels = useMemo<Label[]>(() => {
    const count = SKILLS.length;
    return SKILLS.map(({ name, level }, i) => {
      // Fibonacci sphere distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        name,
        level,
        position: new THREE.Vector3(
          RADIUS * Math.sin(phi) * Math.cos(theta),
          RADIUS * Math.sin(phi) * Math.sin(theta),
          RADIUS * Math.cos(phi)
        ),
      };
    });
  }, []);

  useFrame(({ camera, size }, delta) => {
    // Fit the sphere (plus label overhang) in both dimensions at any canvas shape.
    const aspect = size.width / size.height;
    const tanHalf = Math.tan((GLOBE_FOV / 2) * (Math.PI / 180));
    camera.position.z = Math.max(
      FIT_HALF_HEIGHT / tanHalf,
      (size.width < 600 ? FIT_HALF_WIDTH_NARROW : FIT_HALF_WIDTH) / (aspect * tanHalf)
    );

    const g = groupRef.current;
    if (!g) return;
    const d = dragRef.current;
    if (d && (d.dx || d.dy)) {
      // Apply drag, then let momentum decay.
      g.rotation.y += d.dx;
      g.rotation.x = THREE.MathUtils.clamp(g.rotation.x + d.dy, -1.2, 1.2);
      d.dx *= d.active ? 0 : 0.92;
      d.dy *= d.active ? 0 : 0.92;
      if (Math.abs(d.dx) < 1e-4) d.dx = 0;
      if (Math.abs(d.dy) < 1e-4) d.dy = 0;
    } else if (!reduceMotion && !d?.active && !hovered) {
      g.rotation.y += delta * 0.15;
    }

    // Depth cue: labels on the far side fade and shrink so the front reads cleanly.
    g.updateMatrixWorld();
    labels.forEach((l, i) => {
      const t = textRefs.current[i] as (THREE.Mesh & { fillOpacity: number }) | null;
      if (!t) return;
      const z = tmp.copy(l.position).applyMatrix4(g.matrixWorld).z / RADIUS; // -1 (back) … 1 (front)
      const front = (z + 1) / 2;
      const isHover = hovered === l.name;
      t.fillOpacity = isHover ? 1 : 0.08 + 0.92 * front ** 1.6;
      t.scale.setScalar(isHover ? 1.35 : 0.72 + 0.38 * front);
      t.renderOrder = Math.round(front * 100);
    });
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 24, 24]} />
        <meshBasicMaterial color={wire} wireframe transparent opacity={light ? 0.06 : 0.05} />
      </mesh>
      <Suspense fallback={null}>
        {labels.map((label, i) => (
          <SkillTag
            key={label.name}
            label={label}
            color={LEVEL_COLOR[label.level] ?? accent.value}
            fontSize={fontSize}
            hovered={hovered === label.name}
            onHover={setHovered}
            textRef={(el) => {
              textRefs.current[i] = el;
            }}
          />
        ))}
      </Suspense>
    </group>
  );
}

export default function SkillsGlobe() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, dx: 0, dy: 0, x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onDown = (e: React.PointerEvent) => {
    drag.current.active = true;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    d.dx += (e.clientX - d.x) * 0.006;
    d.dy += (e.clientY - d.y) * 0.006;
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const onUp = () => {
    drag.current.active = false;
  };

  return (
    <div
      ref={wrapRef}
      className="relative w-full h-[340px] sm:h-[420px] md:h-[500px] overflow-hidden select-none"
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
      data-cursor="Drag"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      aria-label="Interactive 3D globe of skills — drag to spin"
      role="img"
    >
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: GLOBE_FOV }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />
        <Suspense fallback={null}>
          <Globe dragRef={drag} />
        </Suspense>
        <AdaptiveEvents />
        <Preload all />
      </Canvas>
      <p
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[0.68rem] tracking-[0.16em] uppercase"
        style={{ color: 'var(--text-tertiary)' }}
      >
        Drag to spin<span className="hidden md:inline"> · hover a skill</span>
      </p>
      <ul
        className="pointer-events-none absolute top-4 left-4 hidden md:flex flex-col gap-1.5 font-mono text-[0.68rem]"
        style={{ color: 'var(--text-tertiary)' }}
        aria-hidden="true"
      >
        <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />Expert</li>
        <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />Proficient</li>
        <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: '#8b8b9e' }} />Familiar</li>
      </ul>
    </div>
  );
}
