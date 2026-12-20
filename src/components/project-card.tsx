import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow } from "./ui";
import { ProjectPreview } from "./project-preview";

export function ProjectCard({ project, index = 0, exhibition = false }: { project: Project; index?: number; exhibition?: boolean }) {
  return (
    <article className={`project-card project-card--${index % 3}`} data-slide={exhibition || undefined}>
      <Link className="project-card__link" href={`/projects/${project.slug}`} aria-label={`Explore ${project.title}`}>
        <ProjectPreview videoSrc={project.previewVideo}>
          <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(min-width: 901px) 64vw, 92vw" />
        </ProjectPreview>
        <div className="project-card__detail">
          <p className="secondary">{project.category}{project.date && <> · <time dateTime={project.date.iso}>{project.date.label}</time></>}</p>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          {project.technologies.length > 0 && <p className="secondary">{project.technologies.join(" · ")}</p>}
          <span className="project-card__action">View case study <Arrow /></span>
        </div>
      </Link>
    </article>
  );
}
