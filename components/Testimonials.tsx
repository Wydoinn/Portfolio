import { testimonials } from "@/lib/data";
import Icon from "./Icon";

export default function Testimonials() {
  return (
    <section id="testimonials" className="wrap section-body split">
      <h2>Recommendation</h2>
      <div>
        {testimonials.map((person) => (
          <figure key={person.profileUrl}>
            <blockquote className="text-lg text-ink">
              “{person.excerpt}”
            </blockquote>
            <details className="my-5">
              <summary className="cursor-pointer text-sm hover:text-amber">
                Full recommendation
              </summary>
              {person.paragraphs.map((text) => (
                <p className="my-4" key={text}>
                  {text}
                </p>
              ))}
            </details>
            <figcaption>
              <a
                className="inline-link"
                href={person.profileUrl}
                target="_blank"
                rel="noreferrer"
              >
                {person.name} <Icon name="arrow" size={14} />
              </a>
              {person.role},{" "}
              <a
                className="hover:text-amber"
                href={person.companyUrl}
                target="_blank"
                rel="noreferrer"
              >
                {person.company}
              </a>
              <span className="block mt-1 text-sm text-muted">
                {person.relationship} · {person.date}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
