'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import * as THREE from 'three';
import { useAccentColor } from '@/lib/useAccentColor';

/* ─── Tuning ─── */
const BOX_H = 0.42;
const START = 3; // footprint of the first layer
const TRAVEL = 4.2; // how far a layer slides either side of the stack
const PERFECT = 0.1; // snap tolerance for a "perfect" drop
const BEST_KEY = 'lanre-stack-best';

/** Each layer is a piece of a real production stack, bottom-up. */
const LAYERS = [
  'Bare metal', 'Linux', 'Docker', 'PostgreSQL', 'Redis', 'Laravel', 'Node.js', 'BullMQ', 'Kafka', 'WebSockets',
  'Qdrant', 'RAG pipeline', 'LLM', 'AI Agents', 'API gateway', 'Next.js', 'CDN', 'Users',
];

export const MILESTONES = [
  { at: 5, label: 'MVP shipped' },
  { at: 10, label: 'First 1K users' },
  { at: 15, label: 'Series A traffic' },
  { at: 20, label: '40K users scaled' },
  { at: 30, label: 'Planet scale' },
];

const rank = (score: number) =>
  score >= 30 ? 'Planet-scale architect' : score >= 20 ? 'Principal engineer' : score >= 10 ? 'Senior engineer' : score >= 5 ? 'Shipped an MVP' : 'Still in staging';

type Axis = 'x' | 'z';
type Block = { id: number; x: number; z: number; w: number; d: number; y: number; hue: number };
type Status = 'idle' | 'playing' | 'over';

const BASE: Block = { id: 0, x: 0, z: 0, w: START, d: START, y: -BOX_H, hue: 0 };

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function useBlockColor(hue: number, baseHue: number, light: boolean) {
  return useMemo(() => new THREE.Color().setHSL(((baseHue + hue * 0.045) % 1 + 1) % 1, 0.7, light ? 0.6 : 0.6), [hue, baseHue, light]);
}

function Slab({ block, baseHue, light }: { block: Block; baseHue: number; light: boolean }) {
  const color = useBlockColor(block.hue, baseHue, light);
  return (
    <mesh position={[block.x, block.y + BOX_H / 2, block.z]}>
      <boxGeometry args={[block.w, BOX_H, block.d]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.08} />
    </mesh>
  );
}

/** A sliced-off overhang: tumbles away under gravity, then hides. */
function Falling({ block, dir, baseHue, light }: { block: Block; dir: [number, number]; baseHue: number; light: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const vel = useRef({ y: 0, t: 0 });
  const color = useBlockColor(block.hue, baseHue, light);

  useFrame((_, delta) => {
    const m = meshRef.current;
    if (!m || !m.visible) return;
    const v = vel.current;
    v.t += delta;
    v.y -= 18 * delta;
    m.position.y += v.y * delta;
    m.position.x += dir[0] * 1.6 * delta;
    m.position.z += dir[1] * 1.6 * delta;
    m.rotation.x += dir[1] * 2.4 * delta;
    m.rotation.z -= dir[0] * 2.4 * delta;
    if (v.t > 2.5) m.visible = false;
  });

  return (
    <mesh ref={meshRef} position={[block.x, block.y + BOX_H / 2, block.z]}>
      <boxGeometry args={[block.w, BOX_H, block.d]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.08} transparent opacity={0.85} />
    </mesh>
  );
}

/** The layer currently sliding back and forth; its position is shared through `moverRef`. */
function Mover({
  block,
  axis,
  speed,
  baseHue,
  light,
  moverRef,
}: {
  block: Block;
  axis: Axis;
  speed: number;
  baseHue: number;
  light: boolean;
  moverRef: React.RefObject<{ pos: number; dir: number }>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = useBlockColor(block.hue, baseHue, light);
  const center = axis === 'x' ? block.x : block.z;

  useEffect(() => {
    moverRef.current.pos = center - TRAVEL;
    moverRef.current.dir = 1;
  }, [block.id, center, moverRef]);

  useFrame((_, delta) => {
    const m = meshRef.current;
    const mv = moverRef.current;
    if (!m) return;
    mv.pos += mv.dir * speed * Math.min(delta, 0.05);
    if (mv.pos > center + TRAVEL) mv.dir = -1;
    if (mv.pos < center - TRAVEL) mv.dir = 1;
    if (axis === 'x') m.position.x = mv.pos;
    else m.position.z = mv.pos;
  });

  return (
    <mesh ref={meshRef} position={[axis === 'x' ? center - TRAVEL : block.x, block.y + BOX_H / 2, axis === 'z' ? center - TRAVEL : block.z]}>
      <boxGeometry args={[block.w, BOX_H, block.d]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.08} emissive={color} emissiveIntensity={0.12} />
    </mesh>
  );
}

/** Follows the top of the tower; pulls back to show the whole thing when the game ends. */
function CameraRig({ height, overview }: { height: number; overview: boolean }) {
  const look = useRef({ y: 0, span: 10 });
  useFrame(({ camera, size }, delta) => {
    const cam = camera as THREE.OrthographicCamera;
    const k = 1 - Math.exp(-delta * 3.5);
    const l = look.current;
    const targetY = overview ? height / 2 - 1 : Math.max(0, height - 1.2);
    const targetSpan = overview ? Math.max(10, height * 1.25 + 5) : 10;
    l.y += (targetY - l.y) * k;
    l.span += (targetSpan - l.span) * k;
    cam.position.set(8, 8 + l.y, 8);
    cam.lookAt(0, l.y, 0);
    const zoom = Math.min(size.width, size.height) / l.span;
    if (Math.abs(cam.zoom - zoom) > 0.01) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
  });
  return null;
}

export default function StackGame() {
  const { accent } = useAccentColor();
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === 'light';
  const baseHue = useMemo(() => new THREE.Color(accent.value).getHSL({ h: 0, s: 0, l: 0 }).h, [accent.value]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef({ pos: 0, dir: 1 });
  const nextId = useRef(1);

  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [run, setRun] = useState(0);
  const [stack, setStack] = useState<Block[]>([BASE]);
  const [falling, setFalling] = useState<{ block: Block; dir: [number, number] }[]>([]);
  const [axis, setAxis] = useState<Axis>('x');
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(readBest);
  const [flash, setFlash] = useState<{ id: number; text: string } | null>(null);

  const score = stack.length - 1;
  const top = stack[stack.length - 1];
  const speed = Math.min(3 + score * 0.12, 7.5);
  const current: Block = { ...top, id: stack.length, y: top.y + BOX_H, hue: stack.length };
  const lastLayer = score > 0 ? LAYERS[(score - 1) % LAYERS.length] : null;
  const nextLayer = LAYERS[score % LAYERS.length];

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '80px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 1400);
    return () => clearTimeout(t);
  }, [flash]);

  const start = useCallback(() => {
    setRun((r) => r + 1);
    setStack([BASE]);
    setFalling([]);
    setAxis('x');
    setCombo(0);
    setFlash(null);
    setStatus('playing');
    wrapRef.current?.focus({ preventScroll: true });
  }, []);

  const drop = useCallback(() => {
    if (status !== 'playing') {
      start();
      return;
    }
    const pos = moverRef.current.pos;
    const prevC = axis === 'x' ? top.x : top.z;
    const size = axis === 'x' ? top.w : top.d;
    let delta = pos - prevC;
    const perfect = Math.abs(delta) < PERFECT;
    if (perfect) delta = 0;
    const overlap = size - Math.abs(delta);
    const sign = Math.sign(delta) || 1;
    const fallDir: [number, number] = axis === 'x' ? [sign, 0] : [0, sign];
    const y = top.y + BOX_H;
    const id = nextId.current++;

    if (overlap <= 0) {
      // Missed entirely — the whole layer falls and the system goes down.
      const lost: Block = { ...top, id, y, hue: stack.length, [axis]: pos };
      setFalling((f) => [...f.slice(-10), { block: lost, dir: fallDir }]);
      setStatus('over');
      if (score > best) {
        setBest(score);
        try {
          localStorage.setItem(BEST_KEY, String(score));
        } catch {}
      }
      return;
    }

    const center = prevC + delta / 2;
    const newCombo = perfect ? combo + 1 : 0;
    // Three perfect drops in a row widen the layer a little (up to the original footprint).
    const grow = perfect && newCombo >= 3 ? 0.18 : 0;
    const placed: Block =
      axis === 'x'
        ? { ...top, id, y, hue: stack.length, x: center, w: Math.min(START, overlap + grow) }
        : { ...top, id, y, hue: stack.length, z: center, d: Math.min(START, overlap + grow) };

    if (!perfect) {
      const cut = Math.abs(delta);
      const offC = center + sign * (overlap / 2 + cut / 2);
      const off: Block = axis === 'x' ? { ...placed, id: -id, x: offC, w: cut } : { ...placed, id: -id, z: offC, d: cut };
      setFalling((f) => [...f.slice(-10), { block: off, dir: fallDir }]);
    }

    const newScore = score + 1;
    const milestone = MILESTONES.find((m) => m.at === newScore);
    if (milestone) setFlash({ id, text: `🎉 ${milestone.label}` });
    else if (perfect) setFlash({ id, text: newCombo > 1 ? `Perfect ×${newCombo}` : 'Perfect!' });

    setCombo(newCombo);
    setStack((s) => [...s, placed]);
    setAxis((a) => (a === 'x' ? 'z' : 'x'));
  }, [status, start, axis, top, stack.length, score, best, combo]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) drop();
    }
  };

  const pedestal = light ? '#d6d3cb' : '#262638';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] gap-5 lg:gap-6">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Scale the Stack — a stacking game. Press Space or Enter, or tap, to drop each layer."
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (e.button === 0 && !(e.target as HTMLElement).closest('button')) drop();
        }}
        className="stack-stage relative h-[440px] sm:h-[520px] rounded-3xl overflow-hidden select-none outline-none focus-visible:ring-2"
        style={{ touchAction: 'manipulation', cursor: 'pointer', ['--tw-ring-color' as string]: 'var(--accent)' }}
        data-cursor={status === 'playing' ? 'Drop' : undefined}
      >
        <Canvas
          orthographic
          frameloop={visible ? 'always' : 'never'}
          dpr={[1, 1.75]}
          camera={{ position: [8, 8, 8], zoom: 40, near: -100, far: 200 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={light ? 0.9 : 0.75} />
          <directionalLight position={[6, 14, 4]} intensity={1.7} />
          <directionalLight position={[-6, 4, -8]} intensity={0.35} />
          <CameraRig height={score * BOX_H} overview={status === 'over'} />
          {/* Foundation */}
          <mesh position={[0, -BOX_H - 2, 0]}>
            <boxGeometry args={[START, 4, START]} />
            <meshStandardMaterial color={pedestal} roughness={0.8} />
          </mesh>
          {stack.slice(1).map((b) => (
            <Slab key={b.id} block={b} baseHue={baseHue} light={light} />
          ))}
          {falling.map((f) => (
            <Falling key={f.block.id} block={f.block} dir={f.dir} baseHue={baseHue} light={light} />
          ))}
          {status === 'playing' && (
            <Mover key={`${run}-${current.id}`} block={current} axis={axis} speed={speed} baseHue={baseHue} light={light} moverRef={moverRef} />
          )}
        </Canvas>

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 p-5 sm:p-6 flex items-start justify-between">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-tertiary)' }}>
              Layers
            </p>
            <p className="font-display text-5xl sm:text-6xl font-bold leading-none gradient-text tabular-nums" aria-live="polite">
              {score}
            </p>
            {status === 'playing' && (
              <p className="mt-2 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                {lastLayer ? <>✓ {lastLayer} · </> : null}next: <span style={{ color: 'var(--text-primary)' }}>{nextLayer}</span>
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-tertiary)' }}>
              Best
            </p>
            <p className="font-display text-2xl font-bold leading-none tabular-nums" style={{ color: 'var(--text-primary)' }}>
              {best}
            </p>
          </div>
        </div>

        <AnimatePresence>
          {flash && (
            <motion.p
              key={flash.id}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-sm font-medium"
              style={{ background: 'var(--accent)', color: '#fff', boxShadow: '0 10px 30px -10px var(--accent-glow)' }}
            >
              {flash.text}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Start / game-over card */}
        <AnimatePresence>
          {status !== 'playing' && (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, delay: status === 'over' ? 0.6 : 0 }}
              className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[24rem] glass rounded-2xl p-5 text-center"
            >
              {status === 'idle' ? (
                <>
                  <p className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Scale the Stack</p>
                  <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Drop each layer onto the one below. Overhangs get cut — miss completely and the system goes down.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: '#ef4444' }}>Outage at layer {score + 1}</p>
                  <p className="mt-1 font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {score} layers · {rank(score)}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {score > 0 && score >= best ? 'New personal best!' : `Your best is ${best}.`}
                  </p>
                </>
              )}
              <button
                onClick={start}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-mono text-sm font-medium transition-shadow hover:shadow-[0_0_24px_var(--accent-glow)]"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                {status === 'idle' ? <Play size={15} /> : <RotateCcw size={15} />}
                {status === 'idle' ? 'Start building' : 'Redeploy'}
              </button>
              <p className="mt-2.5 font-mono text-[0.68rem]" style={{ color: 'var(--text-tertiary)' }}>
                tap · click · space
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Milestones — unlocked by your best run, kept on this device */}
      <aside className="card p-5 sm:p-6" style={{ borderRadius: '1.5rem' }}>
        <div className="card-content">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-muted)', color: 'var(--accent)' }}>
              <Trophy size={17} />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg leading-tight" style={{ color: 'var(--text-primary)' }}>Milestones</h3>
              <p className="font-mono text-[0.68rem]" style={{ color: 'var(--text-tertiary)' }}>
                {MILESTONES.filter((m) => Math.max(best, score) >= m.at).length}/{MILESTONES.length} unlocked
              </p>
            </div>
          </div>
          <ol className="space-y-2">
            {MILESTONES.map((m) => {
              const got = Math.max(best, score) >= m.at;
              return (
                <li
                  key={m.at}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors"
                  style={{
                    background: got ? 'var(--accent-muted)' : 'var(--surface-2)',
                    border: `1px solid ${got ? 'color-mix(in srgb, var(--accent) 40%, transparent)' : 'var(--border)'}`,
                  }}
                >
                  <span
                    className="w-7 h-7 shrink-0 rounded-lg flex items-center justify-center font-mono text-[0.7rem] font-bold"
                    style={{ background: got ? 'var(--accent)' : 'var(--surface-3)', color: got ? '#fff' : 'var(--text-tertiary)' }}
                  >
                    {got ? <Zap size={13} /> : m.at}
                  </span>
                  <span className="text-sm font-medium" style={{ color: got ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {m.label}
                  </span>
                  <span className="ml-auto font-mono text-[0.68rem]" style={{ color: 'var(--text-tertiary)' }}>{m.at} layers</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
            Every layer is a piece of a real production stack — the same climb from bare metal to AI agents that I make for a living,
            minus the 3 a.m. pages.
          </p>
        </div>
      </aside>
    </div>
  );
}
