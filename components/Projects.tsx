import { projects, type ProjectStatus } from "@/lib/data";
import Reveal from "./Reveal";

const statusStyle: Record<ProjectStatus, string> = {
  ACTIVE: "text-teal border-teal/40 bg-teal/5",
  STABLE: "text-amber border-amber/40 bg-amber/5",
  ARCHIVED: "text-muted border-line bg-surface2",
};

function ProjectLinks({ p }: { p: (typeof projects)[number] }) {
  return (
    <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-2">
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-amber hover:text-amber2 transition-colors"
        >
          visit live site <span aria-hidden>↗</span>
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-teal hover:text-amber transition-colors"
        >
          view source <span aria-hidden>→</span>
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const orderedProjects = [...projects].sort((a, b) => a.pid.localeCompare(b.pid));

  return (
    <section id="projects" className="relative z-10 px-5 sm:px-8 py-24 border-t border-line">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs text-muted uppercase tracking-wide">ls -la ./work</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-mono font-bold text-ink">selected work</h2>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 gap-5">
          {orderedProjects.map((p, i) => (
            <Reveal key={p.pid} delay={i * 0.05}>
              <article className="group h-full flex flex-col border border-line rounded-lg bg-surface card-grain p-6 transition-colors hover:border-amber/50">
                <div className="flex items-start justify-between gap-4 font-mono text-xs">
                  <span className="text-muted">PID {p.pid}</span>
                  <span className={`px-2 py-0.5 rounded-full border ${statusStyle[p.status]}`}>
                    {p.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-mono font-bold text-ink group-hover:text-amber transition-colors">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-ink/80">{p.summary}</p>
                <p className="mt-3 text-sm text-muted leading-relaxed">{p.detail}</p>

                {p.flow && p.flow.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[11px] text-muted">
                    {p.flow.map((step, i) => (
                      <span key={step} className="flex items-center gap-1.5">
                        <span className="rounded-full border border-line/80 px-2 py-0.5 text-ink/70 transition-colors group-hover:border-amber/30 group-hover:text-ink">
                          {step}
                        </span>
                        {i < p.flow!.length - 1 && <span aria-hidden className="text-line">→</span>}
                      </span>
                    ))}
                  </div>
                )}

                <ProjectLinks p={p} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
