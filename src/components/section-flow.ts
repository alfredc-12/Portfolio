import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createArchiveConveyor } from "./archive-conveyor";

type Boundary = string | (() => string);

function handoff(trigger: HTMLElement, start: Boundary, end: Boundary) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger, start, end, scrub: true },
  });
}

export function createSectionFlow(root: HTMLElement, introduction: HTMLElement, compact: boolean, seekWork: (progress: number) => void) {
  const work = root.querySelector<HTMLElement>(".portfolio-work");
  const showcase = work?.querySelector<HTMLElement>(".selected-works");
  const archive = root.querySelector<HTMLElement>(".portfolio-archive");
  const archiveStage = archive?.querySelector<HTMLElement>(".project-archive");
  const stack = root.querySelector<HTMLElement>("#stack");
  const services = root.querySelector<HTMLElement>("#services");
  const contact = root.querySelector<HTMLElement>("#contact");
  if (!work || !showcase || !archive || !archiveStage || !stack || !services || !contact) return;

  root.dataset.flow = "true";
  const device = showcase.querySelector(".selected-works__device");
  const reflection = showcase.querySelector(".selected-works__reflection");
  const heading = showcase.querySelectorAll(".selected-works__word");
  const info = showcase.querySelectorAll(".selected-works__info, .selected-works__progress");
  const rail = archive.querySelector(".project-archive__rail");
  const scroller = rail?.querySelector(".project-archive__scroller");
  const releaseConveyor = compact ? undefined : createArchiveConveyor(archive, archiveStage);

  handoff(work, compact ? "top 88%" : "top 77%", "top top")
    .to(introduction.querySelector(".editorial-intro__title"), { xPercent: -5, yPercent: -46, opacity: .24, duration: .7 }, .13)
    .to(introduction.querySelector(".editorial-intro__workspace > *"), { xPercent: 17, yPercent: -19, duration: .92 }, 0)
    .to(introduction.querySelector(".editorial-intro__portrait > *"), { xPercent: -17, yPercent: -22, scale: 1.08, duration: .85 }, 0)
    .to(introduction.querySelector(".editorial-intro__field"), { xPercent: 11, yPercent: -13, duration: .94 }, 0)
    .to(introduction.querySelector(".editorial-intro__copy > p"), { x: -21, y: -36, opacity: 0, duration: .56 }, .25)
    .fromTo(showcase,
      { "--work-cut-left": compact ? "30%" : "36%", "--work-cut-right": compact ? "16%" : "20%" },
      { "--work-cut-left": "0%", "--work-cut-right": "0%", duration: .92 }, 0)
    .from(heading, { xPercent: -7, yPercent: 110, stagger: .09, duration: .58 }, .1)
    .from(device, {
      xPercent: compact ? 10 : 23, yPercent: compact ? 9 : 18,
      transformPerspective: 1200, rotationY: compact ? 0 : -9, scale: .86, opacity: .45, duration: .79,
    }, .13)
    .from(reflection, { xPercent: 24, opacity: .12, duration: .68 }, .18)
    .from(info, { y: 20, opacity: 0, duration: .33 }, .59);

  if (work.hasAttribute("data-sequence")) {
    ScrollTrigger.create({
      trigger: work,
      start: "top top",
      end: () => `+=${Math.max(1, work.offsetHeight - showcase.offsetHeight)}`,
      onUpdate: ({ progress }) => seekWork(progress),
      onRefresh: ({ progress }) => seekWork(progress),
    });
  }

  const enterArchive = handoff(archive, "top 94%", () => archive.hasAttribute("data-archive-sticky")
    ? `top ${getComputedStyle(archiveStage).top}`
    : "top 28%")
    .to(device, { xPercent: compact ? 5 : 10, yPercent: -2, scale: .76, opacity: .24, duration: .85 }, .13)
    .to(heading, { xPercent: -4, yPercent: -117, stagger: .07, duration: .56 }, .09)
    .to(info, { y: -26, opacity: 0, duration: .47 }, .24)
    .to(reflection, { xPercent: 17, opacity: .18, duration: .8 }, .12)
    .from(archive.querySelector(".project-archive__heading span"), { xPercent: 9, yPercent: 107, duration: .58 }, .24)
    .from(archive.querySelector(".action-link"), { x: 14, duration: .35 }, .46);
  if (rail) enterArchive.from(rail, { x: compact ? 24 : 92, y: compact ? 18 : 49, opacity: .35, duration: .78 }, .16);

  const leaveArchive = handoff(archive,
    () => archive.hasAttribute("data-archive-sticky") ? "bottom 94%" : "top top",
    () => archive.hasAttribute("data-archive-sticky") ? "bottom 32%" : "bottom 16%")
    .to(archive.querySelector(".project-archive__intro"), { x: -12, y: -24, opacity: .45, duration: .78 }, .08);
  if (scroller) leaveArchive.to(scroller, { x: compact ? -7 : -40, y: compact ? -8 : -34, duration: .78 }, 0);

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
    seekWork(0);
    releaseConveyor?.();
    delete root.dataset.flow;
  };
}
