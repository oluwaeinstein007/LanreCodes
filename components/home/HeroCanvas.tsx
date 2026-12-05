'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveEvents, Preload } from '@react-three/drei';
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

function Shape() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const { accent } = useAccentColor();
  const { reduceMotion } = useReduceMotionStore();
  const pointer = usePointerRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    if (!reduceMotion) {
      // Base spin plus a damped tilt toward the pointer.
      g.rotation.y += delta * (hovered ? 0.5 : 0.18);
      const tx = pointer.current.y * 0.35 + Math.sin(t * 0.3) * 0.1;
      const tz = -pointer.current.x * 0.2;
      g.rotation.x += (tx - g.rotation.x) * 0.05;
      g.rotation.z += (tz - g.rotation.z) * 0.05;
      if (innerRef.current) innerRef.current.rotation.y -= delta * 0.4;
    }
    const target = hovered ? 1.75 : 1.6;
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * 0.08);
  });

  const color = new THREE.Color(accent.value);
  const glow = color.clone().multiplyScalar(0.5);

  return (
    <group
      ref={groupRef}
      scale={1.6}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} wireframe transparent opacity={0.85} />
      </mesh>
      <mesh ref={innerRef} scale={0.55}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh scale={0.75}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={glow} transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export default function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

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
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <Shape />
        </Suspense>
        <AdaptiveEvents />
        <Preload all />
      </Canvas>
    </div>
  );
}
