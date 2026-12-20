import Image from "next/image";
import Link from "next/link";
import { archivePlaceholders, archivePreviews } from "@/data/work-gallery";
import { ProjectPlaceholder } from "./project-placeholder";
import { Arrow, SiteLink } from "./ui";
import "./project-archive.css";

export function ProjectArchive() {
  const previews = archivePreviews.length ? archivePreviews : archivePlaceholders;

  return (
    <div id="project-archive" className="portfolio-archive">
      <section className="project-archive" aria-labelledby="project-archive-title">
        <div className="frame project-archive__layout">
          <div className="project-archive__intro">
            <h2 id="project-archive-title" className="project-archive__heading"><span>All projects</span></h2>
            <SiteLink href="/projects">View all projects</SiteLink>
          </div>
          <div className="project-archive__rail">
            <div className="project-archive__scroller" tabIndex={0} role="region" aria-label="Project previews">
              <div className="project-archive__track">
                <ul className="project-archive__list">
                  {previews.map((preview) => {
                    const temporary = "number" in preview;
                    const content = (
                      <>
                        <div className="project-archive__image">
                          {temporary ? <ProjectPlaceholder number={preview.number} /> : (
                            <Image
                              src={preview.image}
                              alt={preview.imageAlt ?? ""}
                              fill
                              sizes="(max-width: 900px) 47vw, (max-height: 700px) 22vw, 21vw"
                              fetchPriority="low"
                            />
                          )}
                        </div>
                        <div className="project-archive__caption">
                          <div>
                            <h3>{preview.title}</h3>
                            {!temporary && (preview.category || preview.date) && (
                              <p>
                                {preview.category}
                                {preview.category && preview.date && " · "}
                                {preview.date && <time dateTime={preview.date.iso}>{preview.date.label}</time>}
                              </p>
                            )}
                          </div>
                          {!temporary && <Arrow />}
                        </div>
                      </>
                    );
                    return (
                      <li key={preview.id}>
                        {temporary
                          ? <div className="project-archive__tile">{content}</div>
                          : <Link className="project-archive__tile" href={preview.href}>{content}</Link>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
