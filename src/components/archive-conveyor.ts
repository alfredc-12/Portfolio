import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function createArchiveConveyor(chapter: HTMLElement, stage: HTMLElement) {
  const viewport = stage.querySelector<HTMLElement>(".project-archive__scroller");
  const track = viewport?.querySelector<HTMLElement>(".project-archive__track");
  const list = track?.querySelector<HTMLElement>(".project-archive__list");
  const last = list?.lastElementChild;
  if (!viewport || !track || !list || !(last instanceof HTMLElement)) return;

  chapter.dataset.conveyor = "true";

  const measure = () => {
    const angle = parseFloat(getComputedStyle(chapter).getPropertyValue("--archive-angle")) * Math.PI / 180;
    const cos = Math.cos(angle);
    const readableEdge = viewport.clientWidth - Math.min(160, viewport.clientWidth * .16);
    const finalEdge = track.offsetLeft + (list.offsetWidth - last.offsetWidth) * cos + last.offsetWidth;
    const x = Math.max(0, finalEdge - readableEdge);
    const y = x * Math.tan(angle);
    const travel = Math.ceil(Math.hypot(x, y) * .58);
    const hold = travel ? Math.min(108, Math.round(last.offsetWidth * .35)) : 0;
    chapter.toggleAttribute("data-archive-sticky", travel > 0);
    chapter.style.setProperty("--archive-scroll", `${travel + hold}px`);
    return { x, y, cos, travel, hold };
  };

  let path = measure();
  const movement = gsap.timeline({ paused: true }).fromTo(track, { x: 0, y: 0 }, {
    x: () => -path.x,
    y: () => -path.y,
    duration: 1,
    ease: "none",
    immediateRender: false,
  });
  const clamp = gsap.utils.clamp(0, 1);

  const refresh = () => {
    path = measure();
    movement.invalidate();
  };
  const sync = (trigger: ScrollTrigger) => {
    const progress = path.travel ? clamp((trigger.scroll() - trigger.start) / path.travel) : 0;
    movement.progress(progress);
  };
  ScrollTrigger.addEventListener("refreshInit", refresh);
  const trigger = ScrollTrigger.create({
    trigger: chapter,
    start: () => `top ${chapter.hasAttribute("data-archive-sticky") ? getComputedStyle(stage).top : "0px"}`,
    end: () => `+=${Math.max(1, path.travel + path.hold)}`,
    onUpdate: sync,
    onRefresh: sync,
  });
  sync(trigger);

  const prepare = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    list.querySelectorAll("img").forEach((image) => { image.loading = "eager"; });
    prepare.disconnect();
  }, { rootMargin: "800px 0px" });
  prepare.observe(viewport);

  const revealFocusedProject = (event: FocusEvent) => {
    if (!path.travel || !(event.target instanceof HTMLAnchorElement)) return;
    const card = event.target.closest("li");
    if (!card) return;
    const bounds = viewport.getBoundingClientRect();
    const tile = event.target.getBoundingClientRect();
    if (tile.left >= bounds.left + 3 && tile.right <= bounds.right - 3
      && tile.top >= Math.max(0, bounds.top) && tile.bottom <= Math.min(innerHeight, bounds.bottom)) return;

    const center = track.offsetLeft + (card.offsetLeft + card.offsetWidth / 2) * path.cos;
    const progress = clamp((center - viewport.clientWidth * .54) / path.x);
    window.scrollTo({ top: trigger.start + progress * path.travel, behavior: "instant" });
  };
  viewport.addEventListener("focusin", revealFocusedProject);

  return () => {
    trigger.kill();
    movement.kill();
    prepare.disconnect();
    viewport.removeEventListener("focusin", revealFocusedProject);
    ScrollTrigger.removeEventListener("refreshInit", refresh);
    for (const property of ["transform", "translate", "rotate", "scale"]) {
      track.style.removeProperty(property);
    }
    delete chapter.dataset.conveyor;
    delete chapter.dataset.archiveSticky;
    chapter.style.removeProperty("--archive-scroll");
  };
}
