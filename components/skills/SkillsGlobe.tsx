'use client';

import { Suspense, useEffect, useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, AdaptiveEvents, Preload } from '@react-three/drei';
import { useTheme } from 'next-themes';
import * as THREE from 'three';
import { useAccentColor } from '@/lib/useAccentColor';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import { allSkillNames } from '@/lib/data/skills';

function SkillTag({
  text,
  position,
  opacity,
  color,
}: {
  text: string;
  position: THREE.Vector3;
  opacity: number;
  color: THREE.Color;
}) {
  return (
    <Text
      position={position}
      fontSize={0.17}
      color={color}
      anchorX="center"
      anchorY="middle"
      fillOpacity={opacity}
      outlineOpacity={0}
    >
      {text}
    </Text>
  );
}

function Globe({ dragRef }: { dragRef: React.RefObject<{ active: boolean; dx: number; dy: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const { reduceMotion } = useReduceMotionStore();
  const { accent } = useAccentColor();
  const { resolvedTheme } = useTheme();
  const color = useMemo(() => new THREE.Color(accent.value), [accent.value]);
  const wire = resolvedTheme === 'light' ? '#000000' : '#ffffff';

  const skillData = useMemo(() => {
    const radius = 2.4;
    const count = allSkillNames.length;
    return allSkillNames.map((name, i) => {
      // Fibonacci sphere distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      const opacity = 0.4 + (0.6 * (z / radius + 1)) / 2;
      return { name, position: new THREE.Vector3(x, y, z), opacity };
    });
  }, []);

  useFrame(({ camera, size }, delta) => {
    // Pull the camera back on narrow canvases so the whole sphere stays in frame.
    const aspect = size.width / size.height;
    camera.position.z = aspect < 1.2 ? 5.5 * Math.min(1.9, 1.35 / aspect) : 5.5;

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
    } else if (!reduceMotion && !d?.active) {
      g.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[2.4, 20, 20]} />
        <meshBasicMaterial color={wire} wireframe transparent opacity={0.07} />
      </mesh>
      <Suspense fallback={null}>
        {skillData.map(({ name, position, opacity }) => (
          <SkillTag key={name} text={name} position={position} opacity={opacity} color={color} />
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
        camera={{ position: [0, 0, 5.5], fov: 50 }}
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
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[0.68rem] tracking-[0.16em] uppercase"
        style={{ color: 'var(--text-tertiary)' }}
      >
        Drag to spin
      </p>
    </div>
  );
}
