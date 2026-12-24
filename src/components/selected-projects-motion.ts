import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const foreground = { xPercent: -57, yPercent: -51, scale: .92, rotationY: -5, rotationZ: -2, z: 103 };
const upperRight = { xPercent: -24, yPercent: -86, scale: .63, rotationY: -10, rotationZ: 5, z: 15 };
const lowerRight = { xPercent: -19, yPercent: -12, scale: .55, rotationY: -12, rotationZ: 6, z: 2 };

export function createSelectedProjectsMotion(work: HTMLElement, stage: HTMLElement) {
  const planes = [...stage.querySelectorAll<HTMLElement>("[data-project-plane]")];
  const details = [...stage.querySelectorAll<HTMLElement>("[data-project-detail]")];
  if (!planes.length) return;

  const pose = (index: number, active: number) => {
    if (index === active) return foreground;
    if (planes.length === 2) return active === 0 ? upperRight : lowerRight;
    return (index - active + planes.length) % planes.length === 1 ? upperRight : lowerRight;
  };

  let active = -1;
  const activate = (next: number) => {
    if (active === next) return;
    const focus = document.activeElement;
    const focusedPlane = focus?.closest<HTMLElement>("[data-project-plane]");
    active = next;
    planes.forEach((plane, index) => {
      const selected = index === active;
      plane.toggleAttribute("data-active", selected);
      plane.querySelector("button")?.setAttribute("aria-pressed", String(selected));
      details[index]?.toggleAttribute("data-active", selected);
    });
    if (focus instanceof HTMLElement && focusedPlane && !focus.getClientRects().length) {
      const available = [...focusedPlane.querySelectorAll<HTMLElement>("a, button")]
        .find(control => control.getClientRects().length > 0);
      (available ?? details[active]?.querySelector("h3"))?.focus({ preventScroll: true });
    }
  };

  work.dataset.exhibition = "true";
  planes.forEach((plane, index) => gsap.set(plane, pose(index, 0)));
  activate(0);

  if (planes.length === 1) return () => { delete work.dataset.exhibition; };

  const exchange = .72;
  const interval = 1.15;
  const first = .34;
  const changes = planes.slice(1).map((_, index) => first + index * interval);
  const duration = changes[changes.length - 1] + exchange + .43;
  const checkpoints = [first / 2, ...changes.map(start => start + exchange + .19)];
  const sequence = gsap.timeline({ paused: true });
  sequence.to({}, { duration }, 0);
  changes.forEach((start, index) => {
    planes.forEach((plane, planeIndex) => {
      sequence.to(plane, { ...pose(planeIndex, index + 1), duration: exchange, ease: "sine.inOut" }, start);
    });
  });
  sequence.eventCallback("onUpdate", () => {
    const next = changes.filter(start => sequence.time() >= start + exchange / 2).length;
    activate(next);
  });

  const scroll = ScrollTrigger.create({
    animation: sequence,
    trigger: work,
    start: "top top",
    end: () => `+=${Math.max(1, work.offsetHeight - stage.offsetHeight)}`,
    scrub: true,
  });

  const select = (event: MouseEvent) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-project-select]") : null;
    if (!button) return;
    const index = Number(button.dataset.projectSelect);
    if (index !== active) {
      const top = scroll.start + (scroll.end - scroll.start) * checkpoints[index] / duration;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };
  stage.addEventListener("click", select);

  return () => {
    stage.removeEventListener("click", select);
    activate(0);
    delete work.dataset.exhibition;
  };
}
