import { editorialPhotos } from "@/data/profile";
import { EditorialMedia } from "./editorial-media";
import { ShootingStars } from "./shooting-stars";

export function Introduction() {
  return (
    <section id="intro" className="editorial-intro" aria-labelledby="intro-title" tabIndex={-1}>
      <ShootingStars />
      <div className="editorial-intro__field" aria-hidden="true" />
      <div className="editorial-intro__rim" aria-hidden="true"><div className="editorial-glint" /></div>
      <div className="editorial-intro__workspace">
        <EditorialMedia label="Workspace photo" photo={editorialPhotos.workspace} sizes="(max-width: 900px) 84vw, 57vw" />
      </div>
      <div className="editorial-intro__portrait">
        <EditorialMedia label="Introduction portrait" photo={editorialPhotos.introduction} sizes="(max-width: 900px) 48vw, 33vw" />
      </div>
      <h2 id="intro-title" className="editorial-intro__title">
        <span><span>Curious</span></span>{" "}
        <span><span>by design.</span></span>
      </h2>
      <div className="editorial-intro__copy">
        <p>I’m David Alfred Gludo, an Information Technology student majoring in Business Analytics, exploring the intersection of software, data, and design.</p>
      </div>
    </section>
  );
}
