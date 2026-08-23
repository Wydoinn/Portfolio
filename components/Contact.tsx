import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">connect --to santhosh</p>
          <h2 className="mt-2 font-mono text-2xl font-bold text-ink sm:text-3xl">let&apos;s build something</h2>
          <p className="mt-3 max-w-md text-muted">
            Open to roles and collaborations in AI platform engineering and internal tooling.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block rounded-full bg-amber px-5 py-2.5 font-medium text-bg transition-colors hover:bg-amber2"
            >
              {profile.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-line px-5 py-2.5 text-ink transition-colors hover:border-amber hover:text-amber"
            >
              github
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.kaggle}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-line px-5 py-2.5 text-ink transition-colors hover:border-amber hover:text-amber"
            >
              kaggle
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.x}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-line px-5 py-2.5 text-ink transition-colors hover:border-amber hover:text-amber"
            >
              x / twitter
            </a>
          </Magnetic>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 flex max-w-5xl flex-col justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
        <span>Santhosh - Portfolio</span>
        <span>status: {profile.status.toLowerCase().replace("_", " ")}</span>
      </div>
    </section>
  );
}
