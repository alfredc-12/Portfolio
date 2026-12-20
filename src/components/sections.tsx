import Image from "next/image";
import Link from "next/link";
import { ascendingArt } from "@/data/artwork";
import { certifications } from "@/data/certifications";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { interests, services } from "@/data/services";
import { portfolioTools, technologies } from "@/data/technologies";
import { Brand } from "./brand";
import { ProjectCard } from "./project-card";
import { ProjectExhibition } from "./project-exhibition";
import { ShootingStars } from "./shooting-stars";
import { Arrow, SiteLink } from "./ui";

export function SelectedWork() {
  const featured = projects.filter((project) => project.featured);
  const selected = (featured.length ? featured : projects).slice(0, 4);
  const heading = (
    <div className="section-heading" data-reveal-group>
      <h2 id="work-title" className="section-title" data-reveal>Selected work</h2>
      <div data-reveal><SiteLink href="/projects">Project archive</SiteLink></div>
    </div>
  );

  return (
    <section id="work" className="work angle-in" aria-labelledby="work-title">
      <div className="frame section-space">
        {selected.length > 0 ? (
          <ProjectExhibition count={selected.length} heading={heading}>
            {selected.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} exhibition />)}
          </ProjectExhibition>
        ) : (
          <>
            {heading}
            <div className="work-empty" data-reveal-group>
              <div className="work-empty__copy" data-reveal><p>Project case studies will appear here once published.</p></div>
              <div className="work-empty__art" data-reveal><Image src={ascendingArt} alt="" fill sizes="(max-width: 720px) 100vw, 64vw" /></div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="stack" aria-labelledby="stack-title">
      <div className="frame editorial-grid section-space" data-reveal-group>
        <h2 id="stack-title" className="section-title" data-reveal>Technology stack</h2>
        <div className="stack__rows">
          {(technologies.length > 0 ? technologies : [{ category: "This portfolio", tools: portfolioTools }]).map(({ category, tools }) => (
            <div className="stack__row" key={category} data-reveal>
              <h3>{category}</h3>
              <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="credentials light angle-in" aria-labelledby="credentials-title">
      <div className="frame editorial-grid section-space" data-reveal-group>
        <h2 id="credentials-title" className="section-title" data-reveal>Certifications</h2>
        <div className="editorial-copy">
          {certifications.length ? <ul className="credential-preview" data-reveal>{certifications.slice(0, 3).map((item) => (
            <li key={`${item.name}-${item.issuer}`}><h3>{item.name}</h3><p>{item.issuer}{item.date && <> · <time dateTime={item.date.iso}>{item.date.label}</time></>}</p></li>
          ))}</ul> : <p data-reveal>Credentials will appear here once published.</p>}
          <div data-reveal><SiteLink href="/certifications">Credential archive</SiteLink></div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const published = services.length > 0;
  return (
    <section id="services" className="services light" aria-labelledby="services-title">
      <div className="frame editorial-grid section-space" data-reveal-group>
        <div data-reveal>
          <h2 id="services-title" className="section-title">{published ? "Services" : "Areas of interest"}</h2>
          {!published && <p className="secondary mt-5">Service offerings are pending.</p>}
        </div>
        <div className="disclosures" data-reveal>
          {(published ? services : interests).map((item) => (
            <details key={item.title}>
              <summary><span>{item.title}</span><span className="disclosure-icon" aria-hidden="true" /></summary>
              <p>{item.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="contact-section angle-in" aria-labelledby="home-contact-title">
      <div className="frame section-space" data-reveal-group>
        <h2 id="home-contact-title" className="contact-title" data-reveal>Let’s build something together.</h2>
        <div className="contact-section__actions" data-reveal>
          <SiteLink href={profile.email ? `mailto:${profile.email}` : "/contact"} filled>{profile.email ?? "Contact"}</SiteLink>
          {profile.links.map((link) => <SiteLink key={link.href} href={link.href}>{link.label}</SiteLink>)}
          {profile.resume && <SiteLink href={profile.resume}>Résumé</SiteLink>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <ShootingStars footer />
      <div className="frame site-footer__inner">
        <span>{profile.name}</span>
        <Link href="/" aria-label="David Alfred Gludo, home"><Brand /></Link>
        <a href="#top">Back to top <Arrow /></a>
      </div>
    </footer>
  );
}
