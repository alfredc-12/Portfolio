import gsap from "gsap";
import { createSelectedProjectsMotion } from "./selected-projects-motion";

type Boundary = string | (() => string);

function handoff(trigger: HTMLElement, start: Boundary, end: Boundary) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger, start, end, scrub: true },
  });
}

export function createSectionFlow(root: HTMLElement, introduction: HTMLElement, compact: boolean) {
  const work = root.querySelector<HTMLElement>(".portfolio-work");
  const showcase = work?.querySelector<HTMLElement>(".selected-projects");
  const stack = root.querySelector<HTMLElement>("#stack");
  const services = root.querySelector<HTMLElement>("#services");
  const contact = root.querySelector<HTMLElement>("#contact");
  if (!work || !showcase || !stack || !services || !contact) return;

  root.dataset.flow = "true";
  const releaseProjects = compact ? undefined : createSelectedProjectsMotion(work, showcase);

  handoff(work, compact ? "top 88%" : "top 77%", "top top")
    .to(introduction.querySelector(".editorial-intro__title"), { xPercent: -5, yPercent: -46, opacity: .24, duration: .7 }, .13)
    .to(introduction.querySelector(".editorial-intro__workspace > *"), { xPercent: 17, yPercent: -19, duration: .92 }, 0)
    .to(introduction.querySelector(".editorial-intro__portrait > *"), { xPercent: -17, yPercent: -22, scale: 1.08, duration: .85 }, 0)
    .to(introduction.querySelector(".editorial-intro__field"), { xPercent: 11, yPercent: -13, duration: .94 }, 0)
    .to(introduction.querySelector(".editorial-intro__copy > p"), { x: -21, y: -36, opacity: 0, duration: .56 }, .25)
    .fromTo(showcase,
      { "--work-cut-left": compact ? "10rem" : "36%", "--work-cut-right": compact ? "7rem" : "20%" },
      { "--work-cut-left": compact ? "0rem" : "0%", "--work-cut-right": compact ? "0rem" : "0%", duration: .92 }, 0)
    .from(showcase.querySelectorAll(".selected-projects__word"), { xPercent: -7, yPercent: 110, stagger: .09, duration: .57 }, .16)
    .from(showcase.querySelectorAll(".selected-projects__arrival"), {
      x: compact ? 16 : 70, y: compact ? 16 : 59, opacity: .25, stagger: .09, duration: .53,
    }, .22);

  if (!compact) {
    handoff(stack, "top 93%", "top 36%")
      .to(showcase.querySelector(".selected-projects__editorial"), { x: -27, y: -35, opacity: .25, duration: .7 }, 0)
      .to(showcase.querySelector(".selected-projects__paper"), { xPercent: -13, duration: .78 }, .09)
      .to(showcase.querySelectorAll(".selected-projects__print"), {
        x: 75, y: -30, scale: .89, opacity: .26, stagger: .07, duration: .68,
      }, .1);
  }

  handoff(stack, "top 94%", "top 32%")
    .from(stack.querySelector("h2"), { x: compact ? -10 : -32, y: 19, opacity: .2, duration: .61 }, .2)
    .from(stack.querySelectorAll(".stack__row"), { x: compact ? 12 : 31, y: 18, opacity: .25, stagger: .09, duration: .59 }, .19);

  handoff(services, "top 81%", "top 35%")
    .to(stack.querySelector(".stack__rows"), { x: -19, y: -22, opacity: .57, duration: .61 }, 0)
    .from(services.querySelector("[data-reveal]"), { y: 24, opacity: .27, duration: .68 }, .13)
    .from(services.querySelectorAll("details"), { x: 16, y: 13, opacity: .28, stagger: .08, duration: .53 }, .18);

  handoff(contact, "top 87%", "top 38%")
    .to(services.querySelector(".disclosures"), { x: -13, y: -18, duration: .68 }, 0)
    .from(contact.querySelector("h2"), { x: 28, y: 33, opacity: .24, duration: .75 }, .08)
    .from(contact.querySelector(".contact-section__actions"), { x: 14, y: 15, opacity: .3, duration: .45 }, .43);

  const footer = document.querySelector<HTMLElement>(".site-footer");
  if (footer) handoff(footer, "top bottom", "max").to(contact.querySelector(".frame"), { y: -14, opacity: .84, duration: 1 });

  return () => {
    releaseProjects?.();
    delete root.dataset.flow;
  };
}
