import "@fontsource/barlow-condensed/latin-900-italic.css";
import { editorialPhotos, profile } from "@/data/profile";
import { EditorialMedia } from "./editorial-media";
import { ShootingStars } from "./shooting-stars";
import { Arrow } from "./ui";
import "./hero.css";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <ShootingStars />
      <div className="hero-field" aria-hidden="true">
        <div className="hero-field__depth">
          <div className="hero-field__plane" />
          <div className="hero-field__reflection" />
        </div>
      </div>
      <div className="hero-panel" aria-hidden="true">
        <div className="hero-panel__face">
          <div className="hero-panel__light">
            <div className="hero-panel__rim"><div className="editorial-glint" /></div>
          </div>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="hero-portrait__image">
          <EditorialMedia label="Hero portrait" photo={editorialPhotos.hero} sizes="(max-width: 900px) 80vw, 43vw" />
        </div>
      </div>
      <div className="hero__inner frame">
        <div className="hero__type">
          <p className="hero__identity">IT / {profile.focus}</p>
          <h1 id="hero-title" className="hero-name">
            <span className="hero-name__mask hero-name__mask--first">
              <span className="hero-name__word">
                {profile.firstNames.split(" ").map((name, index) => (
                  <span key={index}>{index > 0 && " "}<span className="hero-name__given">{name}</span></span>
                ))}
              </span>
            </span>{" "}
            <span className="hero-name__mask hero-name__mask--last"><span className="hero-name__word">{profile.surname}</span></span>
          </h1>
        </div>
        <a className="hero__scroll" href="#intro" aria-label="Scroll to the introduction"><Arrow direction="down" /></a>
      </div>
    </section>
  );
}
