import Image from "next/image";
import Link from "next/link";
import { archivePreviews } from "@/data/work-gallery";
import { Arrow, SiteLink } from "./ui";
import "./project-archive.css";

export function ProjectArchive() {
  const empty = archivePreviews.length === 0;

  return (
    <div id="project-archive" className="portfolio-archive" data-empty={empty || undefined}>
      <section className="project-archive" aria-labelledby="project-archive-title">
        <div className="frame project-archive__layout">
          <div className="project-archive__intro">
            <h2 id="project-archive-title" className="project-archive__heading"><span>All projects</span></h2>
            {empty && <p>Case studies will appear here once published.</p>}
            <SiteLink href="/projects">View all projects</SiteLink>
          </div>
          {!empty && (
            <div className="project-archive__rail">
              <div className="project-archive__scroller" tabIndex={0} role="region" aria-label="Project previews">
                <div className="project-archive__track">
                  <ul className="project-archive__list">
                    {archivePreviews.map((preview) => (
                      <li key={preview.id}>
                        <Link className="project-archive__tile" href={preview.href}>
                          <div className="project-archive__image">
                            <Image
                              src={preview.image}
                              alt={preview.imageAlt ?? ""}
                              fill
                              sizes="(max-width: 900px) 47vw, (max-height: 700px) 22vw, 21vw"
                              fetchPriority="low"
                            />
                          </div>
                          <div className="project-archive__caption">
                            <div>
                              <h3>{preview.title}</h3>
                              {(preview.category || preview.date) && (
                                <p>
                                  {preview.category}
                                  {preview.category && preview.date && " · "}
                                  {preview.date && <time dateTime={preview.date.iso}>{preview.date.label}</time>}
                                </p>
                              )}
                            </div>
                            <Arrow />
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
