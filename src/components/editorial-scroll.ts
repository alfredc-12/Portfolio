import gsap from "gsap";

function addReflectionSweep(timeline: gsap.core.Timeline, target: gsap.TweenTarget, start: number, peak: number, end: number) {
  gsap.set(target, { y: 0, yPercent: -8 });
  timeline
    .to(target, { opacity: 1, yPercent: -25.14, duration: peak - start }, start)
    .to(target, { opacity: 0.64, yPercent: -8, duration: end - peak }, peak);
}

export function createEditorialScroll(stage: HTMLElement, hero: HTMLElement, introduction: HTMLElement, linked: boolean) {
  const panel = hero.querySelector(".hero-panel");
  const portrait = hero.querySelector(".hero-portrait");
  const first = hero.querySelector(".hero-name__mask--first");
  const last = hero.querySelector(".hero-name__mask--last");
  const identity = hero.querySelector(".hero__identity");
  const introLink = hero.querySelector<HTMLAnchorElement>('.hero__scroll[href="#intro"]');
  const field = hero.querySelector(".hero-field__depth");
  const heroGlint = hero.querySelector(".editorial-glint");
  const workspace = introduction.querySelector(".editorial-intro__workspace");
  const smallPortrait = introduction.querySelector(".editorial-intro__portrait");
  const titleLines = introduction.querySelectorAll(".editorial-intro__title > span > span");
  const copy = introduction.querySelector(".editorial-intro__copy");
  const introGlint = introduction.querySelector(".editorial-glint");

  if (!linked) {
    const heroExit = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }, defaults: { ease: "none" } })
      .to(field, { xPercent: -5, yPercent: 12 }, 0)
      .to(panel, { scaleX: 1.16, transformOrigin: "left center" }, 0)
      .to(portrait, { xPercent: -9, yPercent: 16, scale: 1.06 }, 0)
      .to(identity, { opacity: 0, y: -12, duration: 0.28 }, 0.16)
      .to(first, { yPercent: -36 }, 0)
      .to(last, { xPercent: 5, yPercent: -24 }, 0);

    const introductionReveal = gsap.timeline({ scrollTrigger: { trigger: introduction, start: "top 95%", end: "bottom 35%", scrub: true }, defaults: { ease: "none" } })
      .fromTo(workspace, { xPercent: 12, y: -22 }, { xPercent: -3, y: 0, duration: 1 }, 0)
      .fromTo(smallPortrait, { xPercent: -9, y: 55 }, { xPercent: 0, y: -15, duration: 0.86 }, 0.14)
      .fromTo(titleLines, { yPercent: 105 }, { yPercent: 0, stagger: 0.09, duration: 0.4 }, 0.02)
      .fromTo(copy, { clipPath: "inset(0 0 100% 0)", y: 22 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.27 }, 0.26);
    addReflectionSweep(heroExit, heroGlint, 0.03, 0.25, 0.5);
    addReflectionSweep(introductionReveal, introGlint, 0.08, 0.46, 1);
    return;
  }

  stage.dataset.linked = "true";
  const curtain = stage.querySelector(".editorial-stage__curtain");
  const edge = stage.querySelector(".editorial-stage__edge");
  const transition = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${Math.round(stage.clientHeight * 1.04)}`,
      pin: true,
      scrub: true,
      refreshPriority: 1,
    },
  });

  transition
    .to(field, { xPercent: -16, yPercent: 10, scale: 1.12, duration: 0.91 }, 0)
    .to(panel, { scaleX: 1.57, yPercent: -4, transformOrigin: "left center", duration: 0.65 }, 0.05)
    .to(portrait, { xPercent: -22, yPercent: 10, scale: 1.19, duration: 0.86 }, 0)
    .to(identity, { opacity: 0, y: -12, duration: 0.18 }, 0.02)
    .to(introLink, { autoAlpha: 0, duration: 0.2 }, 0.04)
    .to(first, { xPercent: -5, yPercent: -84, duration: 0.76 }, 0)
    .to(last, { xPercent: 14, yPercent: -45, duration: 0.88 }, 0)
    .to(edge, { opacity: 1, duration: 0.12 }, 0.29)
    .to(curtain, { xPercent: -136, duration: 0.62 }, 0.32)
    .to(hero, { xPercent: 136, duration: 0.62 }, 0.32)
    .fromTo(workspace, { xPercent: 18, yPercent: -18, scale: 1.08 }, { xPercent: 0, yPercent: 0, scale: 1, duration: 0.6 }, 0.3)
    .fromTo(smallPortrait, { xPercent: -12, yPercent: 35 }, { xPercent: 0, yPercent: 0, duration: 0.54 }, 0.43)
    .fromTo(titleLines, { xPercent: 12, yPercent: 120 }, { xPercent: 0, yPercent: 0, duration: 0.39, stagger: 0.09 }, 0.45)
    .fromTo(copy, { clipPath: "inset(0 0 100% 0)", y: 23 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.26 }, 0.73)
    .to(edge, { opacity: 0, duration: 0.16 }, 0.83);

  addReflectionSweep(transition, stage.querySelectorAll(".editorial-glint"), 0.22, 0.6, 0.99);

  const heroCaption = portrait?.querySelector("figcaption");
  const workspaceCaption = workspace?.querySelector("figcaption");
  if (heroCaption) transition.to(heroCaption, { opacity: 0, duration: 0.18 }, 0.2);
  if (workspaceCaption) transition.from(workspaceCaption, { opacity: 0, duration: 0.19 }, 0.75);

  const pin = transition.scrollTrigger!;
  const skipToIntro = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== "#intro") history.pushState(history.state, "", "#intro");
    window.scrollTo(0, pin.end);
    introduction.focus({ preventScroll: true });
  };
  introLink?.addEventListener("click", skipToIntro);
  const directLink = requestAnimationFrame(() => {
    if (location.hash === "#intro") window.scrollTo(0, pin.end);
  });

  return () => {
    cancelAnimationFrame(directLink);
    introLink?.removeEventListener("click", skipToIntro);
    delete stage.dataset.linked;
  };
}
