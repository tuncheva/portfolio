"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { palette } from "@/lib/palette";

/** Deterministic PRNG so star positions are stable across renders. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTE = [
  new THREE.Color("#ffffff"),
  new THREE.Color(palette.sun),
  new THREE.Color(palette.denim),
  new THREE.Color(palette.coral),
];

// White dominates; accents are rare so the sky stays classy.
const COLOR_WEIGHTS = [0.72, 0.14, 0.1, 0.04];

function pickColor(r: number): THREE.Color {
  let acc = 0;
  for (let i = 0; i < COLOR_WEIGHTS.length; i++) {
    acc += COLOR_WEIGHTS[i];
    if (r < acc) return PALETTE[i];
  }
  return PALETTE[0];
}

const VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.6 + aPhase * 6.2831);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // Perspective attenuation, capped so near stars stay pinpricks, not orbs.
    gl_PointSize = min(aSize * (90.0 / -mv.z), 24.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.05, d);
    alpha *= alpha * vTwinkle * 0.8;
    if (alpha < 0.01) discard;
    // Raw ShaderMaterial skips the renderer's linear->sRGB pass; encode manually
    // so the palette colors don't render darker than the brand hexes.
    gl_FragColor = vec4(pow(vColor, vec3(0.4545)), alpha);
  }
`;

interface LayerProps {
  seed: number;
  count: number;
  /** Distance band of this layer along -z. */
  near: number;
  far: number;
  baseSize: number;
  /** How strongly this layer reacts to scroll (near layers move more). */
  parallax: number;
  frozen: boolean;
}

function StarLayer({ seed, count, near, far, baseSize, parallax, frozen }: LayerProps) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const { positions, sizes, phases, colors } = useMemo(() => {
    const rand = mulberry32(seed);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 90;
      positions[i * 3 + 1] = (rand() - 0.5) * 90;
      positions[i * 3 + 2] = -near - rand() * (far - near);
      sizes[i] = baseSize * (0.5 + rand());
      phases[i] = rand();
      const c = pickColor(rand());
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, sizes, phases, colors };
  }, [seed, count, near, far, baseSize]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    if (!points.current || !material.current) return;

    if (!frozen) {
      material.current.uniforms.uTime.value = clock.elapsedTime;
      points.current.rotation.z = clock.elapsedTime * 0.004;
    }

    // Scroll parallax: drift the layer upward as the page scrolls down.
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    points.current.position.y = progress * parallax;
  });

  return (
    // Key by count so a device-tier change remounts with clean buffers.
    <points ref={points} key={`${seed}-${count}`}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

/** CSS-only fallback when WebGL is unavailable. */
function StaticStars() {
  const shadows = useMemo(() => {
    const rand = mulberry32(97);
    const out: string[] = [];
    for (let i = 0; i < 90; i++) {
      const x = (rand() * 100).toFixed(2);
      const y = (rand() * 100).toFixed(2);
      const c = ["#ffffff", palette.sun, palette.denim][Math.floor(rand() * 3)];
      out.push(`${x}vw ${y}vh 0 0 ${c}`);
    }
    return out.join(", ");
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute h-px w-px rounded-full opacity-70"
        style={{ boxShadow: shadows }}
      />
    </div>
  );
}

export default function Starfield() {
  const reducedMotion = usePrefersReducedMotion();
  const tier = useDeviceTier();
  const webgl = useMemo(
    () => (typeof window === "undefined" ? false : supportsWebGL()),
    [],
  );

  if (!webgl) return <StaticStars />;

  const scale = tier === "high" ? 1 : 0.35;

  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [0, 0, 1], fov: 60, near: 0.1, far: 120 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      frameloop={reducedMotion ? "demand" : "always"}
    >
      {/* far dust, mid field, near bright stars */}
      <StarLayer seed={11} count={Math.round(2600 * scale)} near={40} far={100} baseSize={1.6} parallax={2.5} frozen={reducedMotion} />
      <StarLayer seed={23} count={Math.round(1400 * scale)} near={18} far={40} baseSize={2.2} parallax={5} frozen={reducedMotion} />
      <StarLayer seed={41} count={Math.round(400 * scale)} near={6} far={18} baseSize={2.6} parallax={9} frozen={reducedMotion} />
    </Canvas>
  );
}
