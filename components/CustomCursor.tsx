"use client";

import { useEffect, useRef } from "react";

const TRAIL = [
  { size: 8, opacity: 0.8 },
  { size: 7, opacity: 0.6 },
  { size: 6, opacity: 0.42 },
  { size: 5, opacity: 0.26 },
];

export default function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const container = containerRef.current;
    const ring = ringRef.current;
    const dots = dotRefs.current.filter((dot): dot is HTMLSpanElement => dot !== null);
    if (!container || !ring || dots.length !== TRAIL.length) return;

    const target = { x: -100, y: -100 };
    const cursor = { ...target };
    const trail = TRAIL.map(() => ({ ...target }));
    let frame = 0;
    let visible = false;

    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        container.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      container.style.opacity = "0";
    };

    const render = () => {
      cursor.x += (target.x - cursor.x) * 0.28;
      cursor.y += (target.y - cursor.y) * 0.28;
      ring.style.transform = `translate3d(${cursor.x - 12}px, ${cursor.y - 12}px, 0)`;

      trail.forEach((point, index) => {
        const leader = index === 0 ? target : trail[index - 1];
        point.x += (leader.x - point.x) * 0.2;
        point.y += (leader.y - point.y) * 0.2;
        const size = TRAIL[index].size;
        dots[index].style.transform = `translate3d(${point.x - size / 2}px, ${point.y - size / 2}px, 0)`;
      });

      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300] hidden opacity-0 transition-opacity duration-150 sm:block">
      <span
        ref={ringRef}
        className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-ink/90 bg-bg/20 shadow-[0_0_18px_rgba(255,176,0,0.2)] will-change-transform"
      >
        <span className="h-2 w-2 rounded-full bg-amber shadow-[0_0_10px_rgba(255,176,0,0.75)]" />
      </span>
      {TRAIL.map(({ size, opacity }, index) => (
        <span
          key={size}
          ref={(element) => {
            dotRefs.current[index] = element;
          }}
          className="absolute left-0 top-0 rounded-full bg-amber will-change-transform"
          style={{ width: size, height: size, opacity, boxShadow: "0 0 10px rgba(255,176,0,0.38)" }}
        />
      ))}
    </div>
  );
}
