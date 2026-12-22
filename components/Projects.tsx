import Image from "next/image";
import { currentProject, projects, profile, type Project } from "@/lib/data";
import Icon from "./Icon";

function ProjectCard({
  project,
}: {
  project: typeof currentProject | Project;
}) {
  const archived = "detail" in project ? project : null;
  const Heading = archived ? "h3" : "h2";
  return (
    <article className="feature">
      <Image src={project.image} fill unoptimized alt="" />
      <div>
        <p className="eyebrow">
          {!archived && <i />}
          {archived?.category ?? "Currently building"}
        </p>
        <Heading className="project-title">{project.name}</Heading>
        <p>{archived?.detail ?? project.summary}</p>
        {archived && <p className="flow">{archived.flow.join(" → ")}</p>}
        <div className="project-links">
          <a
            className="inline-link"
            href={project.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" /> View on GitHub{" "}
            <Icon name="arrow" size={15} />
          </a>
          {project.liveUrl ? (
            <a
              className="inline-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live demo <Icon name="arrow" size={15} />
            </a>
          ) : (
            !archived && <span>Live demo coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <ProjectCard project={currentProject} />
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
            <ProjectCard project={project} />
          </details>
        ))}
      </div>
    </section>
  );
}
