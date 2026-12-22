import { stackGroups } from "@/lib/data";

export default function Stack() {
  return (
    <section id="stack" className="wrap section-body split">
      <h2>Tech stack</h2>
      <div className="grid gap-8">
        {stackGroups.map((group) => (
          <div key={group.label}>
            <p className="eyebrow mb-3">{group.label}</p>
            <p>{group.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
