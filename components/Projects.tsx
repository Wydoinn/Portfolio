import Image from "next/image";
import { currentProject, projects, profile } from "@/lib/data";
import Icon from "./Icon";

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <article className="feature">
        <Image
          src={currentProject.image}
          fill
          unoptimized
          alt="Illustrated Chennai skyline and a fishing boat off Marina Beach"
        />
        <div>
          <p className="eyebrow">
            <i />
            Currently building
          </p>
          <h2>{currentProject.name}</h2>
          <p>{currentProject.summary}</p>
          <a
            className="inline-link"
            href={currentProject.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" />
            View on GitHub <Icon name="arrow" size={15} />
          </a>
        </div>
      </article>
      <div className="section-body">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <h2>More projects</h2>
          <a
            className="inline-link"
            href={profile.github + "?tab=repositories"}
            target="_blank"
            rel="noreferrer"
          >
            All repositories <Icon name="arrow" />
          </a>
        </div>
        {projects.map((project, index) => (
          <details key={project.name} className="project">
            <summary>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <strong>{project.name}</strong>
              <span>{project.summary}</span>
            </summary>
            <div>
              <p>{project.detail}</p>
              <p className="font-mono text-xs my-5 leading-6">
                {project.flow.join(" → ")}
              </p>
              <div className="flex gap-6">
                <a
                  className="inline-link"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Icon name="arrow" />
                </a>
                {project.liveUrl && (
                  <a
                    className="inline-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo <Icon name="arrow" />
                  </a>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
