"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import type { GalaxyShape } from "@/lib/types";

/** Deterministic PRNG: the same seed always grows the same galaxy. */
function seededRandom(seed: number) {
  let state = seed * 9301 + 49297;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state & 0xfffffff) / 0x10000000;
  };
}

const VERTEX = /* glsl */ `
  attribute float aRadius;
  attribute float aAngle;
  attribute float aHeight;
  attribute float aSize;
  attribute vec3 aScatter;
  uniform float uTime;
  uniform float uForm;
  uniform float uPixelRatio;
  varying float vRadius;
  varying float vSpark;
  varying float vGas;

  void main() {
    // Inner stars orbit faster than outer ones, like the real thing.
    float angle = aAngle + uTime * 0.16 / (aRadius + 0.7);
    vec3 disc = vec3(cos(angle) * aRadius, aHeight, sin(angle) * aRadius);
    // Each star arrives on its own schedule: the core first, the rim last.
    float t = smoothstep(0.0, 1.0, clamp(uForm * 1.8 - aRadius * 0.16, 0.0, 1.0));
    vec3 pos = mix(aScatter, disc, t);

    vRadius = aRadius;
    vGas = step(12.0, aSize);
    vSpark = 0.75 + 0.25 * sin(uTime * 1.4 + aAngle * 9.0);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (30.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uTint;
  varying float vRadius;
  varying float vSpark;
  varying float vGas;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, d);
    if (alpha < 0.02) discard;
    vec3 core = vec3(1.0, 0.93, 0.82);
    vec3 color = mix(core, uTint, smoothstep(0.1, 1.9, vRadius));
    float fade = 1.0 - smoothstep(3.2, 5.2, vRadius);
    float outside = smoothstep(0.0, 1.3, vRadius);
    float star = alpha * alpha * vSpark * (0.2 + 0.6 * fade) * (0.45 + 0.55 * outside);
    // Gas is the same points drawn huge and almost transparent.
    float gas = alpha * alpha * 0.05 * fade * (0.3 + 0.7 * outside);
    gl_FragColor = vec4(color, mix(star, gas, vGas));
  }
`;

/** uForm value at which every star has reached its orbit. */
const FORMED = 1.6;
const TILT_X = 0.72;
const TILT_Z = -0.32;

interface StarsProps {
  shape: GalaxyShape;
  tint: string;
  count: number;
  /** Reduced motion: show the finished galaxy, standing still. */
  still: boolean;
}

function SpiralStars({ shape, tint, count, still }: StarsProps) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const stars = useMemo(() => {
    const rand = seededRandom(shape.seed);
    /** Roughly normal noise in -1.5…1.5, dense around zero. */
    const noise = () => rand() + rand() + rand() - 1.5;

    const radius = new Float32Array(count);
    const angle = new Float32Array(count);
    const height = new Float32Array(count);
    const size = new Float32Array(count);
    const scatter = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const isGas = i < count * 0.035;
      const inBulge = rand() < 0.16;
      const r = inBulge
        ? Math.abs(noise()) * 0.85
        : 0.35 + Math.pow(rand(), 0.8) * 4.6;
      const arm = Math.floor(rand() * shape.arms) * ((Math.PI * 2) / shape.arms);
      // A third of the stars drift between the arms so they don't look drawn.
      const drift =
        !isGas && rand() < 0.34 ? noise() * 2.4 : noise() * (0.4 + 0.2 / (r + 0.4));

      radius[i] = r;
      angle[i] = inBulge
        ? rand() * Math.PI * 2
        : arm + Math.log(r + 0.6) * (shape.twist * 0.72) + drift;
      height[i] = noise() * (inBulge ? 0.42 : 0.13 / (0.5 + r * 0.25));
      size[i] = isGas
        ? 24 + rand() * 34
        : rand() < 0.03
          ? 3.2 + rand() * 2.2
          : 0.7 + rand() * (inBulge ? 0.9 : 1.4);
      scatter[i * 3] = noise() * 13;
      scatter[i * 3 + 1] = noise() * 9;
      scatter[i * 3 + 2] = noise() * 9;
    }
    return { position: new Float32Array(count * 3), radius, angle, height, size, scatter };
  }, [shape, count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uForm: { value: still ? FORMED : 0 },
      // Raw ShaderMaterial skips the linear→sRGB pass, so hand it sRGB values.
      uTint: { value: new THREE.Color(tint).convertLinearToSRGB() },
      uPixelRatio: { value: 1 },
    }),
    [tint, still],
  );

  useEffect(() => {
    if (still) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [still]);

  useFrame(({ gl }, delta) => {
    const u = material.current?.uniforms;
    if (!u || !group.current) return;
    u.uPixelRatio.value = gl.getPixelRatio();
    if (still) return;

    // Capped, so returning to the tab doesn't jump the animation.
    const dt = Math.min(delta, 0.05);
    u.uTime.value += dt;
    u.uForm.value += (FORMED - u.uForm.value) * (1 - Math.exp(-1.5 * dt));

    // The disc leans a little towards the cursor.
    const ease = 1 - Math.exp(-3 * dt);
    const { rotation } = group.current;
    rotation.x += (TILT_X + pointer.current.y * 0.12 - rotation.x) * ease;
    rotation.z += (TILT_Z - pointer.current.x * 0.1 - rotation.z) * ease;
  });

  return (
    <group ref={group} rotation={[TILT_X, 0, TILT_Z]}>
      {/* Real positions are computed in the shader, so culling can't know them. */}
      <points key={`${shape.seed}-${count}`} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars.position, 3]} />
          <bufferAttribute attach="attributes-aRadius" args={[stars.radius, 1]} />
          <bufferAttribute attach="attributes-aAngle" args={[stars.angle, 1]} />
          <bufferAttribute attach="attributes-aHeight" args={[stars.height, 1]} />
          <bufferAttribute attach="attributes-aSize" args={[stars.size, 1]} />
          <bufferAttribute attach="attributes-aScatter" args={[stars.scatter, 3]} />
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
    </group>
  );
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

interface Props {
  shape: GalaxyShape;
  tint: string;
}

/** A project's spiral galaxy. Client-only: load it with `ssr: false`. */
export default function GalaxySpiral({ shape, tint }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const tier = useDeviceTier();
  const webgl = useMemo(supportsWebGL, []);
  const [visible, setVisible] = useState(true);

  // Stop rendering once the galaxy is scrolled out of view.
  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      {webgl ? (
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 50 }}
          dpr={[1, 1.75]}
          gl={{ antialias: false, alpha: true }}
          frameloop={reducedMotion ? "demand" : visible ? "always" : "never"}
        >
          <SpiralStars
            shape={shape}
            tint={tint}
            count={tier === "high" ? 18000 : 6500}
            still={reducedMotion}
          />
        </Canvas>
      ) : (
        <div
          className="absolute inset-[18%] -rotate-12 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(closest-side, #fff2dc 0%, ${tint} 22%, transparent 100%)`,
            opacity: 0.6,
          }}
        />
      )}
    </div>
  );
}
