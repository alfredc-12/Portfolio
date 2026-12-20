import { ProjectCard } from "@/components/project-card";
import { ProjectPlaceholder } from "@/components/project-placeholder";
import { PageHeading } from "@/components/ui";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/data/site";
import { archivePlaceholders } from "@/data/work-gallery";

export const metadata = pageMetadata("Projects", "Project archive and case studies from David Alfred Gludo.", "/projects");

export default function ProjectsPage() {
  return (
    <div className="inner-page">
      <PageHeading title="Projects" description="A record of the problems I’ve explored through software and data." />
      <section className="inner-panel light angle-in" aria-labelledby="archive-title">
        <div className="frame section-space">
          <h2 id="archive-title" className="section-title">Project archive</h2>
          {projects.length ? <div className="archive-list">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div> : (
            <ul className="project-placeholder-list" aria-label="Temporary project previews">
              {archivePlaceholders.map((preview) => (
                <li key={preview.id}>
                  <ProjectPlaceholder number={preview.number} />
                  <h3>{preview.title}</h3>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
