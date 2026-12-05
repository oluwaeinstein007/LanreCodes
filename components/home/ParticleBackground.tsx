'use client';

import { Suspense, useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import { useAccentColor } from '@/lib/useAccentColor';
import { useTheme } from 'next-themes';

function hexToVec3(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { accent } = useAccentColor();
  const { reduceMotion } = useReduceMotionStore();
  const { resolvedTheme } = useTheme();

  const count = 600;
  const positions = useMemo(() => {
    // Seeded PRNG (mulberry32): keeps render pure while looking random.
    let seed = 0x9e3779b9;
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 20;
      arr[i * 3 + 1] = (rand() - 0.5) * 20;
      arr[i * 3 + 2] = (rand() - 0.5) * 10;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current && !reduceMotion) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.02;
      pointsRef.current.rotation.x = clock.getElapsedTime() * 0.01;
    }
  });

  // Soft round sprite; the default point is a hard square, which looks like grey blocks at this size.
  const sprite = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);

  const opacity = resolvedTheme === 'light' ? 0.18 : 0.5;
  const [r, g, b] = hexToVec3(accent.value);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={new THREE.Color(r, g, b)}
        size={0.09}
        sizeAttenuation
        map={sprite}
        alphaTest={0.01}
        depthWrite={false}
        transparent
        opacity={opacity}
      />
    </points>
  );
}

export default function ParticleBackground() {
  const { reduceMotion } = useReduceMotionStore();
  // Client-only component (dynamic, ssr:false), so matchMedia is safe here.
  // A full-screen WebGL layer isn't worth the battery on phones and tablets.
  const [enabled] = useState(() => window.matchMedia('(min-width: 768px) and (pointer: fine)').matches);
  if (reduceMotion || !enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    >
      <Canvas
        frameloop="always"
        camera={{ position: [0, 0, 8], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        style={{ pointerEvents: 'none' }}
      >
        <Suspense fallback={null}>
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
}
