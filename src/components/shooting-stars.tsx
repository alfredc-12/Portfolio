import type { CSSProperties } from "react";
import "./shooting-stars.css";

// Cross-axis positions, travel times, initial phase, and dot sizes.
const stars = [
  [4, 14, 6, 1], [52, 9, 2, 2], [29, 19, 13, 1], [82, 12, 7, 1.5],
  [17, 23, 9, 1], [65, 11, 8, 1.5], [94, 16, 10, 2], [37, 13, 3, 1],
  [73, 20, 15, 1], [9, 11, 8, 1.5], [47, 17, 10, 1.5], [88, 8, 3, 1],
  [24, 12, 4, 1], [57, 22, 17, 1], [98, 10, 2, 1.5], [41, 18, 11, 2],
  [61, 15, 7, 1], [77, 11, 3, 2], [12, 21, 18, 1], [69, 16, 13, 1.5],
  [33, 10, 7, 1.5], [91, 24, 16, 1], [85, 19, 11, 1.5], [54, 13, 10, 1],
  [79, 15, 1, 1], [96, 12, 8, 1], [45, 20, 5, 1], [8, 9, 2, 2],
] as const;
const directions = ["down", "right", "up", "left"] as const;

export function ShootingStars({ footer = false }: { footer?: boolean }) {
  const particles = footer ? stars.slice(0, 12) : stars;

  return (
    <div className={footer ? "shooting-stars shooting-stars--footer" : "shooting-stars"} aria-hidden="true">
      {particles.map(([lane, duration, phase, size], index) => {
        const direction = directions[index % directions.length];
        const progress = phase / duration;
        const rest = direction === "up" || direction === "left" ? 1 - progress : progress;

        return <span key={lane} className="shooting-stars__track" data-direction={direction} style={{
          "--star-lane": `${lane}%`,
          "--star-duration": `${duration}s`,
          "--star-delay": `${-phase}s`,
          "--star-rest": `${rest * 100}%`,
          "--star-size": `${size * 1.05}px`,
          "--star-trail": `${4 + size * 2 + (24 - duration) * 0.5}px`,
        } as CSSProperties} />;
      })}
    </div>
  );
}
