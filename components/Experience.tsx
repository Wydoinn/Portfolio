import { education, experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">work.log</p>
          <h2 className="mt-2 font-mono text-2xl font-bold text-ink sm:text-3xl">building in the field</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="mt-10 rounded-lg border border-line bg-surface p-6 card-grain sm:p-7 hover:border-amber/30 transition-colors">
            <div className="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-mono text-xl font-bold text-ink">{experience.role}</h3>
                <p className="mt-1 text-sm text-teal">{experience.company}</p>
              </div>
              <p className="font-mono text-xs text-muted">{experience.period}</p>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-1 text-amber">›</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-5 rounded-lg border border-line bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-amber">education</p>
            <div className="mt-2 sm:flex sm:items-start sm:justify-between">
              <div>
                <h3 className="font-mono font-bold text-ink">{education.institution}</h3>
                <p className="mt-1 text-sm text-muted">{education.degree}</p>
              </div>
              <p className="mt-3 font-mono text-xs text-muted sm:mt-0 sm:text-right">
                <span className="block">{education.period}</span>
                <span className="mt-2 block sm:mt-4">{education.location}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
