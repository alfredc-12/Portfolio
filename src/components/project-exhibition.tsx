"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProjectExhibition({ count, heading, children }: { count: number; heading: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLProgressElement>(null);

  useGSAP(() => {
    if (count < 2 || !root.current || !track.current) return;
    const stage = root.current;
    const rail = track.current;
    const media = gsap.matchMedia();

    media.add("(min-width: 901px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
      stage.dataset.pinned = "true";
      const distance = () => rail.scrollWidth - rail.clientWidth;
      const animation = gsap.to(rail, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "center center",
          end: () => `+=${distance()}`,
          pin: true,
          invalidateOnRefresh: true,
          scrub: true,
          onUpdate: ({ progress: value }) => { if (progress.current) progress.current.value = value; },
        },
      });

      const showFocusedProject = (event: FocusEvent) => {
        if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
        const card = event.target.closest<HTMLElement>("[data-slide]");
        const trigger = animation.scrollTrigger;
        if (!card || !trigger) return;
        const portion = gsap.utils.clamp(0, 1, card.offsetLeft / Math.max(1, distance()));
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * portion, behavior: "instant" });
        ScrollTrigger.update();
      };

      stage.addEventListener("focusin", showFocusedProject);
      return () => {
        delete stage.dataset.pinned;
        stage.removeEventListener("focusin", showFocusedProject);
      };
    });

    return () => media.revert();
  }, { scope: root, dependencies: [count], revertOnUpdate: true });

  return (
    <div className="exhibition" ref={root}>
      {heading}
      <div className="exhibition__viewport"><div className="exhibition__track" ref={track}>{children}</div></div>
      {count > 1 && <progress className="exhibition__progress" ref={progress} max={1} value={0} aria-label="Project exhibition progress" />}
    </div>
  );
}
