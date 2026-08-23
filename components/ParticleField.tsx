"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  r: number;
  vx: number;
  vy: number;
  bright: boolean;
  tw: number;
};

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let raf = 0;
    let mouse = { x: -9999, y: -9999, active: false };
    let t = 0;

    const density = isTouch ? 9000 : 4200; // px^2 per particle - lower = denser field

    function resize() {
      const c = canvasRef.current;
      if (!c) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = width * dpr;
      c.height = height * dpr;
      c.style.width = `${width}px`;
      c.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const count = Math.min(420, Math.max(60, Math.floor((width * height) / density)));
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          r: Math.random() * 1.3 + 0.4,
          vx: (Math.random() - 0.5) * 0.07,
          vy: (Math.random() - 0.5) * 0.07,
          bright: Math.random() > 0.88,
          tw: Math.random() * Math.PI * 2,
        };
      });
    }

    function onMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
    }

    function draw() {
      if (!ctx) return;
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.baseX += p.vx;
        p.baseY += p.vy;
        if (p.baseX < -20) p.baseX = width + 20;
        if (p.baseX > width + 20) p.baseX = -20;
        if (p.baseY < -20) p.baseY = height + 20;
        if (p.baseY > height + 20) p.baseY = -20;

        let tx = p.baseX;
        let ty = p.baseY;

        if (mouse.active && !isTouch) {
          const dx = p.baseX - mouse.x;
          const dy = p.baseY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = 160;
          if (dist < radius) {
            const force = (1 - dist / radius) * 18;
            const ang = Math.atan2(dy, dx);
            tx = p.baseX + Math.cos(ang) * force;
            ty = p.baseY + Math.sin(ang) * force;
          }
        }

        p.x += (tx - p.x) * 0.08;
        p.y += (ty - p.y) * 0.08;

        const flicker = p.bright ? 0.6 + Math.sin(t * 2 + p.tw) * 0.35 : 0.32 + Math.sin(t + p.tw) * 0.16;
        const alpha = Math.max(0.12, flicker);
        const size = p.bright ? p.r * 1.8 : p.r;

        if (p.bright) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,176,0,${alpha * 0.08})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = p.bright ? `rgba(255,210,122,${alpha})` : `rgba(233,230,220,${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!reduced) {
      if (!isTouch) window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseleave", onLeave);
      raf = requestAnimationFrame(draw);
    } else {
      // static single frame for reduced-motion users
      draw();
      cancelAnimationFrame(raf);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
