import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeading, SiteLink } from "@/components/ui";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.summary, `/projects/${slug}`);
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  const hasMedia = Boolean(project.gallery?.length || project.previewVideo);
  const sections = [
    ["Objective", project.objective], ["My role", project.role], ["Process", project.process],
    ["Challenges", project.challenges], ["Results", project.results], ["Lessons learned", project.lessons],
  ].filter(([, content]) => content);

  return (
    <article className="inner-page">
      <PageHeading title={project.title} description={project.summary}>
        <p className="secondary">{project.category}</p>
        <div className="actions">
          {project.repository && <SiteLink href={project.repository}>Repository</SiteLink>}
          {project.demo && <SiteLink href={project.demo}>Live demo</SiteLink>}
        </div>
      </PageHeading>
      <figure className="case-cover frame">
        <Image {...project.cover} alt={project.cover.alt} sizes="92vw" priority />
      </figure>
      <div className="light angle-in">
        <div className="frame section-space case-sections">
          {sections.map(([title, content]) => <section key={title} className="editorial-grid"><h2>{title}</h2><p>{content}</p></section>)}
          {project.technologies.length > 0 && <section className="editorial-grid"><h2>Technologies</h2><p>{project.technologies.join(" · ")}</p></section>}
          {hasMedia && <section className="case-gallery">
            <h2>Project visuals</h2>
            {project.gallery?.map((media) => <figure key={media.src}><Image {...media} alt={media.alt} sizes="(min-width: 901px) 70vw, 92vw" /></figure>)}
            {project.previewVideo && <video controls playsInline preload="none" poster={project.cover.src} aria-label={`${project.title} project preview`} src={project.previewVideo} />}
          </section>}
          <nav className="actions" aria-label="Other projects">
            <SiteLink href="/projects" direction="left">Project archive</SiteLink>
            {next && <SiteLink href={`/projects/${next.slug}`}>{next.title}</SiteLink>}
          </nav>
        </div>
      </div>
    </article>
  );
}
