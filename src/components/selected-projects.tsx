import Image from "next/image";
import Link from "next/link";
import { workPreviews, type WorkPreview } from "@/data/work-gallery";
import { Arrow, SiteLink } from "./ui";
import "./selected-projects.css";

const formatNumber = (number: number) => String(number).padStart(2, "0");

function ProjectDetails({ preview, index }: { preview: WorkPreview; index: number }) {
  return (
    <>
      <p className="selected-projects__index">
        <span>{formatNumber(index + 1)}</span> / {formatNumber(workPreviews.length)}
        {preview.category && <span className="selected-projects__category">{preview.category}</span>}
      </p>
      <h3 tabIndex={-1}>{preview.title}</h3>
      <p className="selected-projects__summary">{preview.description}</p>
      {preview.technologies.length > 0 && <p className="selected-projects__tools">{preview.technologies.join(" · ")}</p>}
      {preview.href && <SiteLink href={preview.href}>View project</SiteLink>}
    </>
  );
}

export function SelectedProjects() {
  return (
    <div id="work" className="portfolio-work" data-count={workPreviews.length}>
      <section className="selected-projects" aria-labelledby="selected-projects-title">
        <div className="selected-projects__paper light" aria-hidden="true" />
        <div className="selected-projects__editorial light">
          <h2 id="selected-projects-title" className="selected-projects__heading">
            <span><span className="selected-projects__word">Selected</span></span>{" "}
            <span><span className="selected-projects__word">Projects</span></span>
          </h2>
          <div className="selected-projects__details" aria-live="polite" aria-atomic="true">
            {workPreviews.map((preview, index) => (
              <div key={preview.id} className="selected-projects__detail" data-project-detail data-active={index === 0 || undefined}>
                <ProjectDetails preview={preview} index={index} />
              </div>
            ))}
          </div>
          <div className="selected-projects__archive">
            <SiteLink href="/projects">View all projects</SiteLink>
          </div>
        </div>
        <div className="selected-projects__gallery">
          <div className="selected-projects__planes">
            {workPreviews.map((preview, index) => (
              <article className="selected-projects__plane" key={preview.id} data-project-plane data-active={index === 0 || undefined}>
                <div className="selected-projects__arrival">
                  <div className="selected-projects__print">
                    <Image
                      src={preview.image} alt={preview.imageAlt ?? ""}
                      fill sizes="(min-width: 901px) 52vw, 92vw"
                      loading="eager" fetchPriority="low"
                    />
                    {preview.href && (
                      <Link className="selected-projects__open" href={preview.href} aria-label={`View ${preview.title}`}>
                        <Arrow />
                      </Link>
                    )}
                    <button className="selected-projects__select" type="button" data-project-select={index}
                      aria-label={`Show ${preview.title}`} aria-pressed={index === 0}>
                      <span>{formatNumber(index + 1)}</span>
                    </button>
                  </div>
                </div>
                <div className="selected-projects__static-detail">
                  <ProjectDetails preview={preview} index={index} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
