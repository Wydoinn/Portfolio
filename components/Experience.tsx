import { education, experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="wrap section-body split">
      <h2>Experience</h2>
      <div>
        <p className="eyebrow">{experience.period}</p>
        <h3>{experience.role}</h3>
        <p>{experience.company}</p>
        <ul className="mt-6 space-y-3 list-disc pl-5 marker:text-amber">
          {experience.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="border-t border-line mt-9 pt-9">
          <p className="eyebrow">Education · {education.period}</p>
          <h3>{education.institution}</h3>
          <p>{education.degree}</p>
          <p>{education.location}</p>
        </div>
      </div>
    </section>
  );
}
