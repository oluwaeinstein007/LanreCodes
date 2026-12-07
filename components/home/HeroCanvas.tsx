'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useAccentColor } from '@/lib/useAccentColor';
import { useReduceMotionStore } from '@/lib/useReduceMotion';

/** Pointer position normalised to -1..1, kept in a ref so moving the mouse never re-renders React. */
function usePointerRef() {
  const ref = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ref.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return ref;
}

/** Scroll position as 0..1 of one viewport height, also kept in a ref. */
function useScrollRef() {
  const ref = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      ref.current = Math.min(1, window.scrollY / window.innerHeight);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return ref;
}

function Scene({ lite, size }: { lite: boolean; size: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { accent } = useAccentColor();
  const { reduceMotion } = useReduceMotionStore();
  const pointer = usePointerRef();
  const scroll = useScrollRef();

  const color = useMemo(() => new THREE.Color(accent.value), [accent.value]);
  const second = useMemo(() => color.clone().offsetHSL(0.12, 0, 0.05), [color]);

  useFrame(({ clock }, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const s = scroll.current;
    if (!reduceMotion) {
      // Spin speeds up as you scroll away; the whole group leans toward the pointer.
      g.rotation.y += delta * (0.15 + s * 0.9);
      const tx = pointer.current.y * 0.35 + Math.sin(t * 0.3) * 0.1;
      const tz = -pointer.current.x * 0.25;
      g.rotation.x += (tx - g.rotation.x) * 0.05;
      g.rotation.z += (tz - g.rotation.z) * 0.05;
      if (shellRef.current) shellRef.current.rotation.y -= delta * 0.1;
      if (innerRef.current) innerRef.current.rotation.x += delta * 0.4;
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.35;
      if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.25;
    }
    // Drift back and shrink slightly while the hero scrolls out.
    const target = size * (1 - s * 0.22);
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * 0.08);
    g.position.y += (s * 0.6 - g.position.y) * 0.08;
  });

  return (
    <group ref={groupRef} scale={size}>
      {/* Liquid core */}
      <Float speed={reduceMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh scale={0.5}>
          <icosahedronGeometry args={[1, lite ? 8 : 24]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.8}
            distort={reduceMotion ? 0 : 0.42}
            speed={1.8}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
      </Float>

      {/* Wireframe shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={innerRef} scale={0.82}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={second} emissive={second} emissiveIntensity={0.6} wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbit rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.006, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI / 1.7, -0.5, 0]}>
        <torusGeometry args={[1.7, 0.004, 8, 160]} />
        <meshBasicMaterial color={second} transparent opacity={0.45} />
      </mesh>

      <Sparkles count={lite ? 30 : 70} scale={4} size={2.2} speed={reduceMotion ? 0 : 0.35} color={color} opacity={0.8} />
    </group>
  );
}

/** `size` scales the whole scene; ~1 keeps the outer ring inside a square canvas. */
export default function HeroCanvas({ size = 1.55 }: { size?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Lighter geometry and resolution on phones / coarse pointers.
  const [lite] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches);

  // Stop rendering entirely once the hero scrolls out of view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={wrapRef} style={{ width: '100%', height: '100%' }} aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={lite ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: !lite, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[6, 6, 6]} intensity={14} />
        <pointLight position={[-6, -4, -2]} intensity={8} color="#a855f7" />
        <Suspense fallback={null}>
          <Scene lite={lite} size={size} />
        </Suspense>
      </Canvas>
    </div>
  );
}
