import { pipeline } from "@/lib/data";

export default function PipelineDiagram() {
  return (
    <section className="wrap section-body" id="pipeline">
      <h2>How I build AI systems</h2>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {pipeline.map((step) => (
          <li key={step.id} className="border-t border-line pt-5">
            <p className="eyebrow">
              {step.number} / {step.eyebrow}
            </p>
            <p className="mt-4 text-sm leading-6">{step.detail}</p>
            <p className="text-xs font-mono text-muted mt-3">
              {step.tools.join(" · ")}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
