import { ProjectCard } from "@/components/project-card";
import { PageHeading, SiteLink } from "@/components/ui";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Projects", "Project archive and case studies from David Alfred Gludo.", "/projects");

export default function ProjectsPage() {
  return (
    <div className="inner-page">
      <PageHeading title="Projects" description="A record of the problems I’ve explored through software and data." />
      <section className="inner-panel light angle-in" aria-labelledby="archive-title">
        <div className="frame section-space">
          <h2 id="archive-title" className="section-title">Project archive</h2>
          {projects.length ? <div className="archive-list">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div> : (
            <div className="editorial-copy mt-8"><p>No case studies have been published yet.</p><SiteLink href="/about">About me</SiteLink></div>
          )}
        </div>
      </section>
    </div>
  );
}
