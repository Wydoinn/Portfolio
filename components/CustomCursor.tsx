"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [data-cursor-hover]';

export default function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const container = containerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!container || !dot || !ring) return;

    const target = { x: -100, y: -100 };
    const dotPos = { ...target };
    const ringPos = { ...target };
    let prevRingX = target.x;
    let prevRingY = target.y;

    let hoverScale = 1;
    let hoverTarget = 1;
    let hoverRotate = 0;
    let hoverRotateTarget = 0;
    let pressScale = 1;
    let pressTarget = 1;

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

    const onLeaveWindow = () => {
      visible = false;
      container.style.opacity = "0";
    };

    const onOver = (event: PointerEvent) => {
      const el = (event.target as Element)?.closest?.(INTERACTIVE_SELECTOR);
      if (el) {
        hoverTarget = 1.4;
        hoverRotateTarget = 45;
      }
    };

    const onOut = (event: PointerEvent) => {
      const el = (event.target as Element)?.closest?.(INTERACTIVE_SELECTOR);
      const related = event.relatedTarget as Element | null;
      if (el && !(related && el.contains(related))) {
        hoverTarget = 1;
        hoverRotateTarget = 0;
      }
    };

    const onDown = () => {
      pressTarget = 0.75;
    };
    const onUp = () => {
      pressTarget = 1;
    };

    const render = () => {
      // dot: near-instant follow
      dotPos.x += (target.x - dotPos.x) * 0.5;
      dotPos.y += (target.y - dotPos.y) * 0.5;
      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%) scale(${pressTarget < 1 ? 0.6 : 1})`;

      // ring: lags behind, stretches with velocity, morphs on hover/press
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;

      const dx = ringPos.x - prevRingX;
      const dy = ringPos.y - prevRingY;
      prevRingX = ringPos.x;
      prevRingY = ringPos.y;

      const speed = Math.min(Math.hypot(dx, dy), 30);
      const angle = speed > 0.4 ? Math.atan2(dy, dx) * (180 / Math.PI) : 0;
      const stretch = 1 + speed / 55;

      hoverScale += (hoverTarget - hoverScale) * 0.18;
      pressScale += (pressTarget - pressScale) * 0.25;
      hoverRotate += (hoverRotateTarget - hoverRotate) * 0.18;

      // gentle idle breathing pulse so the ring stays lively even when still
      const pulse = 1 + Math.sin(performance.now() / 450) * 0.06;

      const finalScale = hoverScale * pressScale * pulse;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) rotate(${angle + hoverRotate}deg) scale(${stretch * finalScale}, ${(1 / Math.sqrt(stretch)) * finalScale})`;
      ring.style.borderRadius = hoverTarget > 1 ? "8px" : "999px";
      ring.style.borderColor = hoverTarget > 1 ? "rgba(255,176,0,1)" : "rgba(255,255,255,0.95)";
      ring.style.backgroundColor = hoverTarget > 1 ? "rgba(255,176,0,0.18)" : "rgba(255,255,255,0.06)";
      ring.style.boxShadow =
        hoverTarget > 1
          ? "0 0 16px rgba(255,176,0,0.55)"
          : "0 0 10px rgba(255,255,255,0.35)";

      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerout", onOut);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[300] hidden opacity-0 transition-opacity duration-150 sm:block"
    >
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-5 w-5 border will-change-transform"
        style={{
          borderWidth: 2,
          borderRadius: 999,
          transition: "border-radius 220ms ease, border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease",
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-amber will-change-transform"
        style={{ boxShadow: "0 0 12px rgba(255,176,0,0.95), 0 0 4px rgba(255,255,255,0.6)" }}
      />
    </div>
  );
}
