import Image from "next/image";
import { ascendingArt } from "@/data/artwork";
import { PageHeading, SiteLink } from "@/components/ui";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("About", profile.about, "/about");

export default function AboutPage() {
  const image = profile.portrait ?? { src: ascendingArt, alt: "", width: 1254, height: 1254 };
  return (
    <div className="inner-page">
      <PageHeading title="About me" description={profile.introduction}>{profile.resume && <SiteLink href={profile.resume}>Résumé</SiteLink>}</PageHeading>
      <section className="inner-panel light angle-in" aria-labelledby="background-title">
        <div className="frame section-space about-layout">
          <figure className="about-picture"><Image {...image} alt={image.alt} sizes="(min-width: 721px) 45vw, 92vw" /></figure>
          <div className="editorial-copy">
            <h2 id="background-title" className="section-title">Background</h2>
            <p className="statement">{profile.education}<br />{profile.focus} major</p>
            <p>{profile.about}</p>
            <div className="actions"><SiteLink href="/#stack">Tech stack</SiteLink><SiteLink href="/contact">Contact</SiteLink></div>
          </div>
        </div>
      </section>
    </div>
  );
}
