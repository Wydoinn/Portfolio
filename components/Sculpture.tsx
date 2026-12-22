"use client";

import { useEffect, useRef } from "react";

// Project a bundle of fine strands around a three-lobed torus.
export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    let seed = 142;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ctx.setTransform(1.9, 0, 0, 1.9, 590, 456);
    ctx.clearRect(-310, -236, 620, 472);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 2400; i++) {
      const angle = random() * 2 * PI,
        r = 85 + random() * 205;
      ctx.fillStyle = `rgba(255,131,69,${random() ** 4 * 0.75})`;
      const size = random() * 1.5;
      ctx.fillRect(r * cos(angle), r * sin(angle) * 0.78, size, size);
    }
    for (let i = 0; i < 240; i++) {
      const phase = (i * 2 * PI) / 240;
      const radius = 64 + 8 * sin(phase * 5) + random() * 2;
      ctx.lineWidth = 0.62;
      ctx.beginPath();
      for (let j = 0; j <= 720; j++) {
        const t = (j * PI) / 360;
        const a = phase + 2 * t + 0.5 * sin(3 * t);
        const r = 151 + 35 * cos(3 * t) + radius * cos(a);
        const x = r * cos(t),
          y = r * sin(t),
          z = 84 * sin(3 * t) + radius * sin(a);
        const v = y * 0.68 + z * 0.735;
        ctx.lineTo(x * 0.94 + v * 0.342, v * 0.94 - x * 0.342);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(254,${76 + 34 * cos(phase * 5)},32,${0.095 + 0.24 * random() ** 2})`;
      ctx.stroke();
    }
  }, []);
  return (
    <div className="art" aria-hidden="true">
      <canvas ref={canvas} width="1240" height="944" />
    </div>
  );
}
