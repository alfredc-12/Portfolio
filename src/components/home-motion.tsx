"use client";

import { useCallback, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BrandIntro, playBrandIntro } from "./brand-intro";
import { introReadyEvent } from "./brand-intro-entry";
import { createEditorialScroll } from "./editorial-scroll";
import { createSectionFlow } from "./section-flow";
import { WorkScrollContext, type SeekWork } from "./work-projection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function claimEntry() {
  window.dispatchEvent(new Event(introReadyEvent));
}

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const workScroll = useRef<SeekWork | null>(null);
  const initialAnchor = useRef(true);
  const registerWorkScroll = useCallback((seek: SeekWork | null) => { workScroll.current = seek; }, []);

  useGSAP(() => {
    const scope = root.current;
    if (!scope) return;
    const media = gsap.matchMedia();

    media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 901px) and (min-height: 650px)" }, ({ conditions }) => {
      const entry = document.documentElement.dataset;
      if (!conditions?.motion) {
        if (entry.dagEntry) {
          claimEntry();
          delete entry.dagEntry;
        }
        return;
      }
      const hero = scope.querySelector<HTMLElement>(".hero");
      const introduction = scope.querySelector<HTMLElement>(".editorial-intro");
      const stage = scope.querySelector<HTMLElement>(".editorial-stage");
      if (!hero || !introduction || !stage) return;
      const overlay = scope.querySelector<HTMLElement>(".brand-intro");
      let intro: gsap.core.Timeline | undefined;
      const playLogo = Boolean(entry.dagEntry);
      const compact = !conditions.desktop;
      const navigation = document.querySelectorAll(".site-header[data-home] .desktop-nav a, .site-header[data-home] .site-header__inner > .menu-button");

      const entrance = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } }).timeScale(playLogo ? 1.73 : 1);
      const givenNames = hero.querySelectorAll(".hero-name__given");
      const surname = hero.querySelector(".hero-name__mask--last .hero-name__word");
      gsap.set(givenNames, { xPercent: -12, yPercent: 130, rotation: -4, transformOrigin: "left bottom" });
      gsap.set(surname, { xPercent: 14, yPercent: 128, skewX: -7 });

      entrance
        .from(hero.querySelector(".hero-field"), { opacity: 0, xPercent: 8, duration: 1.02 }, 0.04)
        .from(hero.querySelector(".hero-panel__face"), {
          xPercent: -12,
          yPercent: 15,
          clipPath: "polygon(0 100%, 4% 100%, 0 100%, 0 100%)",
          duration: 0.78,
        }, 0)
        .from(hero.querySelector(".hero-panel__light"), { yPercent: 62, opacity: 0, duration: 1.08 }, 0.17)
        .from(hero.querySelector(".hero-portrait__image"), { x: compact ? -14 : -38, y: compact ? 20 : 52, scale: 1.045, opacity: 0, duration: 0.9 }, 0.2)
        .fromTo(hero.querySelector(".hero__identity"), { x: -18, clipPath: "inset(0 100% 0 0)" }, { x: 0, clipPath: "inset(0 0% 0 0)", duration: 0.39 }, 0.49)
        .to(givenNames, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.68, stagger: 0.08 }, 0.55)
        .to(surname, { xPercent: 0, yPercent: 0, skewX: 0, duration: 0.88 }, 0.74)
        .from(hero.querySelector(".hero__scroll"), { y: -8, opacity: 0, duration: 0.37 }, 1.08);

      if (navigation.length) {
        entrance.from(navigation, { y: -8, opacity: 0, duration: 0.38, stagger: 0.05 }, 0.94);
      }

      const introEvents = new AbortController();
      const hideIntro = () => {
        if (overlay) overlay.hidden = true;
        introEvents.abort();
      };
      const finishIntro = () => {
        hideIntro();
        delete entry.dagEntry;
      };
      const dismiss = (event: Event) => {
        if (!event.isTrusted) return;
        intro?.kill();
        claimEntry();
        finishIntro();
        entrance.progress(1).pause();
      };
      const skipOnKey = (event: KeyboardEvent) => {
        if (event.key === "Escape" || event.key === "Tab") dismiss(event);
      };

      if (playLogo && overlay) {
        overlay.hidden = false;
        intro = playBrandIntro(overlay, {
          onStart: claimEntry,
          onReveal: () => { entrance.play(); },
          onComplete: finishIntro,
        });
        const { signal } = introEvents;
        window.addEventListener("wheel", dismiss, { signal, passive: true });
        window.addEventListener("pointerdown", dismiss, { signal, passive: true });
        window.addEventListener("keydown", skipOnKey, { signal });
      } else {
        entrance.play();
      }
      const cleanupScroll = createEditorialScroll(stage, hero, introduction, !compact);
      const cleanupFlow = createSectionFlow(scope, introduction, compact, (progress) => workScroll.current?.(progress));
      const directLink = requestAnimationFrame(() => {
        if (!initialAnchor.current) return;
        initialAnchor.current = false;
        if (["#work", "#project-archive", "#stack", "#services", "#contact"].includes(location.hash)) {
          document.getElementById(location.hash.slice(1))?.scrollIntoView();
        }
      });

      return () => {
        cancelAnimationFrame(directLink);
        hideIntro();
        cleanupScroll?.();
        cleanupFlow?.();
      };
    });

    return () => media.revert();
  }, { scope: root });

  return (
    <WorkScrollContext.Provider value={registerWorkScroll}>
      <div ref={root} className="portfolio-flow">
        <BrandIntro />
        {children}
      </div>
    </WorkScrollContext.Provider>
  );
}
