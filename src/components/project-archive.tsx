import Image from "next/image";
import Link from "next/link";
import { archivePreviews } from "@/data/work-gallery";
import { Arrow, SiteLink } from "./ui";
import "./project-archive.css";

export function ProjectArchive() {
  return (
    <section id="project-archive" className="project-archive" aria-labelledby="project-archive-title">
      <div className="frame project-archive__layout">
        <div className="project-archive__intro">
          <h2 id="project-archive-title" className="project-archive__heading"><span>All projects</span></h2>
          <SiteLink href="/projects">View all projects</SiteLink>
        </div>
        <div className="project-archive__rail">
          <div className="project-archive__scroller" tabIndex={0} role="region" aria-label="Browse project previews horizontally">
            <ul className="project-archive__list">
              {archivePreviews.map((preview) => {
                const content = (
                  <>
                    <div className="project-archive__image">
                      <Image src={preview.image} alt={preview.imageAlt ?? ""} fill sizes="(max-width: 900px) 50vw, 24vw" />
                    </div>
                    <div className="project-archive__caption">
                      <div>
                        <h3>{preview.title}</h3>
                        <p>
                          {preview.category}
                          {preview.category && preview.date && " · "}
                          {preview.date && <time dateTime={preview.date.iso}>{preview.date.label}</time>}
                          {!preview.href && "Temporary preview"}
                        </p>
                      </div>
                      {preview.href && <Arrow />}
                    </div>
                  </>
                );
                return (
                  <li key={preview.id}>
                    {preview.href
                      ? <Link className="project-archive__tile" href={preview.href}>{content}</Link>
                      : <div className="project-archive__tile">{content}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
