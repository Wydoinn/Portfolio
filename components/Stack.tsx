import { stackGroups } from "@/lib/data";
import Reveal from "./Reveal";

export default function Stack() {
  return (
    <section id="stack" className="relative z-10 px-5 sm:px-8 py-24 border-t border-line">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs text-muted uppercase tracking-wide">cat /etc/stack.conf</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-mono font-bold text-ink">tools I reach for</h2>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden">
          {stackGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.06} y={14} className="bg-surface p-5 hover:bg-surface2 transition-colors">
              <h3 className="font-mono text-xs uppercase tracking-wide text-amber">{g.label}</h3>
              <ul className="mt-3 space-y-2">
                {g.items.map((item) => (
                  <li key={item} className="text-sm text-muted font-mono">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
