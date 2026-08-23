import { pipeline } from "@/lib/data";
import Reveal from "./Reveal";

export default function PipelineDiagram() {
  return (
    <section id="pipeline" className="relative z-10 border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">system.design</p>
          <h2 className="mt-2 max-w-3xl font-mono text-2xl font-bold text-ink sm:text-3xl">
            When the work calls for it, I build the whole system.
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Models are only one part of the system. I build the surrounding ingestion, retrieval,
            orchestration, APIs, evaluation, monitoring, and deployment layers required to turn AI
            capabilities into products people can actually use.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface card-grain">
            <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,176,0,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,176,0,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="pointer-events-none absolute -left-24 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-teal/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 top-0 h-48 w-48 rounded-full bg-amber/10 blur-3xl" />

            <div className="relative border-b border-line/80 px-5 py-4 sm:flex sm:items-center sm:justify-between sm:px-7">
              <div className="flex items-center gap-3 font-mono text-xs text-muted">
                <span className="flex h-2 w-2 rounded-full bg-teal shadow-[0_0_12px_rgba(94,234,212,0.9)]" />
                intelligence-system.map
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-amber sm:mt-0">
                one end-to-end pattern
              </p>
            </div>

            <div className="relative p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <p className="text-ink">A possible path from real-world inputs to better decisions.</p>
                <span className="rounded-full border border-line bg-bg/40 px-3 py-1.5 text-muted">
                  used when complexity earns its place
                </span>
              </div>

              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
                {pipeline.map((node, index) => (
                  <li key={node.id} className="group relative min-w-0">
                    <article className="relative flex h-full min-h-48 flex-col rounded-xl border border-line bg-bg/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber/50 hover:bg-surface2 hover:shadow-[0_16px_40px_-24px_rgba(255,176,0,0.55)]">
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wide">
                        <span className="text-amber">{node.number}</span>
                        <span className="h-2 w-2 rounded-full bg-teal/80 transition-shadow duration-300 group-hover:shadow-[0_0_12px_rgba(94,234,212,0.95)]" />
                      </div>
                      <p className="mt-5 font-mono text-[11px] uppercase tracking-wide text-muted">{node.eyebrow}</p>
                      <h3 className="mt-2 font-mono text-base font-bold leading-snug text-ink">{node.label}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{node.detail}</p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {node.tools.map((tool) => (
                          <span key={tool} className="rounded border border-line px-1.5 py-1 font-mono text-[10px] text-muted">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </article>

                    {index < pipeline.length - 1 && (
                      <div aria-hidden="true" className="absolute -right-5 top-12 z-10 hidden items-center lg:flex">
                        <span className="h-px w-7 bg-gradient-to-r from-amber/70 to-teal/70" />
                        <span className="-ml-1 text-teal">›</span>
                      </div>
                    )}

                  </li>
                ))}
              </ol>

              <div className="relative mt-5 grid gap-3 border-t border-line/80 pt-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="font-mono text-xs text-amber">approach / compose only what the work needs</p>
                  <p className="mt-1 text-sm text-muted">
                    Focused systems stay simple. Integrated systems combine useful capabilities.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px] text-ink">
                  <span className="rounded-full border border-teal/30 bg-teal/5 px-3 py-1.5">focused systems</span>
                  <span className="rounded-full border border-amber/30 bg-amber/5 px-3 py-1.5">integrated platforms</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
