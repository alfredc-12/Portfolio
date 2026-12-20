import { createContext } from "react";
import gsap from "gsap";

export type PreviewPose = {
  x: number;
  y: number;
  depth: number;
  scale: number;
  opacity: number;
};

export type PreviewRenderer = {
  prepare: () => Promise<boolean>;
  paint: (poses: readonly PreviewPose[]) => void;
};

export type SeekWork = (progress: number) => void;
export const WorkScrollContext = createContext<((seek: SeekWork | null) => void) | null>(null);

const docked: PreviewPose = { x: 0, y: 0, depth: 0, scale: 1, opacity: 1 };
const queue: PreviewPose[] = [
  { x: -.30, y: .31, depth: -.19, scale: .69, opacity: 1 },
  { x: -.47, y: .47, depth: -.36, scale: .61, opacity: .82 },
];

export function initialPreviews(count: number) {
  return Array.from({ length: count }, (_, index) => ({ ...(index ? queue[index - 1] : docked) }));
}

export function createPreviewSequence(count: number, paint: (poses: readonly PreviewPose[], index: number) => void) {
  const poses = initialPreviews(count);
  const step = 1.3;
  const clock = { elapsed: 0 };
  const duration = step * (count - 1) + .54;
  const timeline = gsap.timeline({
    paused: true,
    onUpdate: () => paint(poses, Math.min(count - 1, Math.floor((clock.elapsed + .00001) / step))),
  });
  timeline.to(clock, { elapsed: duration, duration, ease: "none" }, 0);

  for (let index = 0; index < count - 1; index++) {
    const start = index * step + .32;
    const outgoing = poses[index];
    const incoming = poses[index + 1];
    const waiting = poses[index + 2];

    timeline
      .to(outgoing, { x: .29, y: .11, depth: .56, duration: .64, ease: "power2.inOut" }, start)
      .to(outgoing, { opacity: 0, duration: .46, ease: "power2.out" }, start + .22)
      .to(incoming, { x: -.15, y: .78, scale: .44, opacity: 1, duration: .32, ease: "power2.inOut" }, start)
      // Keep the lower edge above the bezel while crossing from behind the lid.
      .to(incoming, { depth: .018, duration: .12, ease: "sine.inOut" }, start + .32)
      .to(incoming, { ...docked, duration: .54, ease: "power3.inOut" }, start + .44);

    if (waiting) timeline.to(waiting, { ...queue[0], duration: .65, ease: "power2.inOut" }, start + .15);
  }
  return timeline;
}
