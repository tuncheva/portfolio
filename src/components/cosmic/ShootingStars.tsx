"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { palette } from "@/lib/palette";

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: string;
}

const COLORS = ["#ffffff", palette.sun, palette.sun, palette.denim];

/** Occasional shooting stars streaking across the sky on a 2D canvas. */
export default function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let spawnTimer = 0;
    let nextSpawn = 2000 + Math.random() * 4000;
    let last = performance.now();
    const meteors: Meteor[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = () => {
      const fromLeft = Math.random() > 0.5;
      const speed = 500 + Math.random() * 400;
      const angle = (25 + Math.random() * 20) * (Math.PI / 180);
      meteors.push({
        x: fromLeft
          ? Math.random() * window.innerWidth * 0.4
          : window.innerWidth * (0.6 + Math.random() * 0.4),
        y: Math.random() * window.innerHeight * 0.4,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.5,
        hue: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!document.hidden) {
        spawnTimer += dt * 1000;
        if (spawnTimer >= nextSpawn) {
          spawn();
          spawnTimer = 0;
          nextSpawn = 2500 + Math.random() * 4500;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
            continue;
          }

          const fade = Math.sin((m.life / m.maxLife) * Math.PI);
          const tailX = m.x - m.vx * 0.14;
          const tailY = m.y - m.vy * 0.14;

          const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(1, m.hue);

          ctx.globalAlpha = fade * 0.9;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          // bright head
          ctx.globalAlpha = fade;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}
