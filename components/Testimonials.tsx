"use client";

import { useRef, useState } from "react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

const swipeThreshold = 48;

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const testimonial = testimonials[activeIndex];
  const hasMultiple = testimonials.length > 1;

  const goTo = (nextIndex: number) => {
    setActiveIndex((nextIndex + testimonials.length) % testimonials.length);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    startX.current = event.clientX;
  };

  const onPointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (startX.current === null || !hasMultiple) return;
    const distance = event.clientX - startX.current;
    startX.current = null;

    if (distance <= -swipeThreshold) goTo(activeIndex + 1);
    if (distance >= swipeThreshold) goTo(activeIndex - 1);
  };

  if (!testimonial) return null;

  return (
    <section id="testimonials" className="relative z-10 border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">field.notes</p>
              <h2 className="mt-2 font-mono text-2xl font-bold text-ink sm:text-3xl">others on working with me</h2>
            </div>
            {hasMultiple && (
              <p className="font-mono text-xs text-muted">swipe right for more <span aria-hidden="true">→</span></p>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <article
            aria-label={`Recommendation ${activeIndex + 1} of ${testimonials.length}`}
            className="mt-10 select-none rounded-xl border border-line bg-surface p-6 card-grain transition-colors duration-300 hover:border-amber/40 sm:p-8"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              startX.current = null;
            }}
          >
            <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs text-amber">{`// recommendation_${String(activeIndex + 1).padStart(2, "0")}`}</p>
                <a
                  href={testimonial.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-mono text-xl font-bold text-ink transition-colors hover:text-amber"
                >
                  {testimonial.name} <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-1 text-sm text-muted">
                  {testimonial.role} @{" "}
                  <a
                    href={testimonial.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-teal transition-colors hover:text-amber"
                  >
                    {testimonial.company}
                  </a>
                </p>
              </div>
              <span className="w-fit rounded-full border border-amber/30 bg-amber/5 px-3 py-1 font-mono text-xs text-amber">
                {testimonial.date}
              </span>
            </div>

            <div className="mt-6 max-w-4xl space-y-4 text-sm leading-7 text-ink/80 sm:text-[15px]">
              {testimonial.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </Reveal>

        {hasMultiple && (
          <div className="mt-5 flex items-center justify-between gap-4 font-mono text-xs">
            <div className="flex gap-2" aria-label="Recommendation selection">
              {testimonials.map((item, index) => (
                <button
                  key={item.profileUrl}
                  type="button"
                  aria-label={`Show recommendation from ${item.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex ? "w-7 bg-amber" : "w-2 bg-line hover:bg-muted"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                className="rounded-full border border-line px-3 py-2 text-muted transition-colors hover:border-amber hover:text-amber"
              >
                <span aria-hidden="true">←</span><span className="sr-only">Previous recommendation</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                className="rounded-full border border-line px-3 py-2 text-muted transition-colors hover:border-amber hover:text-amber"
              >
                <span aria-hidden="true">→</span><span className="sr-only">Next recommendation</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
