import { useId } from "react";
import gsap from "gsap";
import { monogram } from "@/data/monogram";

const ascentEdge = "M207 428L495 0";

const construction = {
  left: [{ name: "left", path: "M53 452V41H250L363 150", width: 132 }],
  ascent: [
    { name: "rise", path: "M-60 459H235L505 49L505 -44", width: 112 },
    { name: "fall", path: "M478 -51L642 288H491", width: 116 },
    { name: "crossbar", path: "M492 200L411 375H620", width: 118 },
  ],
  hook: [{ name: "hook", path: "M285 462H720L630 336", width: 128 }],
};

export function BrandIntro() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <div className="brand-intro" hidden aria-hidden="true">
      <div className="brand-intro__backdrop diagonal-cover" />
      <div className="brand-intro__edge diagonal-edge" />
      <div className="brand-intro__mark">
        <svg viewBox="-75 -75 914 639" fill="none" focusable="false">
          <defs>
            <radialGradient id={`${id}-ambient`}>
              <stop stopColor="#1c1c1c" />
              <stop offset="1" stopColor="#1c1c1c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-face`} x1="190" y1="-80" x2="690" y2="610" gradientUnits="userSpaceOnUse">
              <stop stopColor="#929292" />
              <stop offset=".29" stopColor="#4b4b4b" />
              <stop offset=".54" stopColor="#242424" />
              <stop offset=".77" stopColor="#404040" />
              <stop offset="1" stopColor="#161616" />
            </linearGradient>
            <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="425" y2="530" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6e6e6" stopOpacity=".86" />
              <stop offset=".52" stopColor="#939393" stopOpacity=".39" />
              <stop offset="1" stopColor="#626262" stopOpacity=".24" />
            </linearGradient>
            <linearGradient id={`${id}-blue`} x1="207" y1="428" x2="495" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b557a" stopOpacity=".16" />
              <stop offset=".55" stopColor="#527dbf" />
              <stop offset=".76" stopColor="#8fa9ce" />
              <stop offset="1" stopColor="#456a9d" stopOpacity=".3" />
            </linearGradient>
            <linearGradient id={`${id}-reflection`}>
              <stop stopColor="#dedede" stopOpacity="0" />
              <stop offset=".52" stopColor="#dedede" stopOpacity=".9" />
              <stop offset="1" stopColor="#dedede" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${id}-aura`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset=".26" stopColor="#fff" stopOpacity=".09" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".69" />
              <stop offset=".55" stopColor="#fff" stopOpacity=".49" />
              <stop offset=".76" stopColor="#fff" stopOpacity=".08" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${id}-aura-length`} x1="0" y1="0" x2="516" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b557a" stopOpacity="0" />
              <stop offset=".45" stopColor="#43699f" stopOpacity=".26" />
              <stop offset=".71" stopColor="#547caf" stopOpacity=".34" />
              <stop offset="1" stopColor="#3b557a" stopOpacity="0" />
            </linearGradient>
            <mask id={`${id}-aura-mask`} x="-40" y="-40" width="596" height="80" maskUnits="userSpaceOnUse">
              <rect x="-40" y="-40" width="596" height="80" fill={paint("aura")} />
            </mask>
            <clipPath id={`${id}-silhouette`}>
              {Object.entries(monogram).map(([part, contour]) => <path key={part} d={contour} />)}
            </clipPath>
            {Object.entries(construction).map(([part, traces]) => (
              <mask key={part} id={`${id}-${part}`} x="-75" y="-75" width="914" height="639" maskUnits="userSpaceOnUse">
                {traces.map(({ name, path, width }) => (
                  <path key={name} data-trace={name} d={path} pathLength="1" stroke="#fff" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1" />
                ))}
                <rect data-complete x="-2" y="-2" width="768" height="493" fill="#fff" opacity="0" />
              </mask>
            ))}
          </defs>
          <ellipse data-ambient cx="392" cy="246" rx="442" ry="297" fill={paint("ambient")} opacity="0" />
          {Object.entries(monogram).map(([part, contour]) => (
            <g key={part} mask={paint(part)}>
              <path d={contour} fill={paint("face")} stroke={paint("edge")} strokeWidth="2" strokeLinejoin="bevel" />
            </g>
          ))}
          <g data-rim opacity="0">
            <g transform="translate(207 428) rotate(-56.06)" mask={paint("aura-mask")}>
              <path data-trace="rim" d="M0 0H516" pathLength="1" stroke={paint("aura-length")} strokeWidth="80" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            </g>
            <path data-trace="rim" d={ascentEdge} pathLength="1" stroke={paint("blue")} strokeWidth="2.6" strokeDasharray="1" strokeDashoffset="1" />
          </g>
          <g clipPath={paint("silhouette")}>
            <g data-reflection opacity="0">
              <rect x="-245" y="-50" width="174" height="615" transform="skewX(-31)" fill={paint("reflection")} />
            </g>
          </g>
          <g data-intro-finish fill="currentColor" opacity="0">
            {Object.entries(monogram).map(([part, contour]) => <path key={part} d={contour} />)}
          </g>
        </svg>
      </div>
    </div>
  );
}

export function playBrandIntro(overlay: HTMLElement, callbacks: { onStart: () => void; onReveal: () => void; onComplete: () => void }) {
  const mark = overlay.querySelector(".brand-intro__mark");
  const finishedMark = overlay.querySelector("[data-intro-finish]");
  const headerMark = document.querySelector(".site-brand .brand-symbol");
  const trace = (name: string) => overlay.querySelectorAll(`[data-trace="${name}"]`);
  const timeline = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onStart: callbacks.onStart,
    onComplete: callbacks.onComplete,
  });

  let destination: { x: number; y: number; scale: number } | undefined;
  const measureDestination = () => {
    if (destination) return destination;
    const from = finishedMark?.getBoundingClientRect();
    const to = headerMark?.getBoundingClientRect();
    if (!from?.width || !to?.width) return { x: 0, y: 0, scale: 0.85 };

    // The artwork and the padded intro view box share a center.
    destination = {
      x: (to.left + to.width / 2) - (from.left + from.width / 2),
      y: (to.top + to.height / 2) - (from.top + from.height / 2),
      scale: to.width / from.width,
    };
    return destination;
  };

  timeline
    .set(mark, { scale: 1.045, transformOrigin: "center center" }, 0)
    .to(mark, { scale: 1, duration: 2 }, 0)
    .to(overlay.querySelector("[data-ambient]"), { opacity: 0.7, duration: 1.15 }, 0.12)
    .to(trace("left"), { attr: { "stroke-dashoffset": 0 }, duration: 0.72 }, 0.03)
    .to(trace("rise"), { attr: { "stroke-dashoffset": 0 }, duration: 0.85 }, 0.4)
    .to(overlay.querySelector("[data-rim]"), { opacity: 1, duration: 0.23 }, 0.43)
    .to(trace("rim"), { attr: { "stroke-dashoffset": 0 }, duration: 0.8 }, 0.43)
    .to(trace("fall"), { attr: { "stroke-dashoffset": 0 }, duration: 0.5 }, 0.96)
    .to(trace("crossbar"), { attr: { "stroke-dashoffset": 0 }, duration: 0.38 }, 1.22)
    .to(trace("hook"), { attr: { "stroke-dashoffset": 0 }, duration: 0.42 }, 1.41)
    .to(overlay.querySelectorAll("[data-complete]"), { opacity: 1, duration: 0.12 }, 1.76)
    .to(overlay.querySelector("[data-reflection]"), { x: 1190, duration: 0.64 }, 1.64)
    .to(overlay.querySelector("[data-reflection]"), { opacity: 0.32, duration: 0.19 }, 1.66)
    .to(overlay.querySelector("[data-rim]"), { opacity: 0.49, duration: 0.53 }, 1.7)
    .set(overlay, { attr: { "data-dag-travel": "true" } }, 1.99)
    .to(overlay.querySelector(".brand-intro__edge"), { opacity: 1, duration: 0.12 }, 1.99)
    .to(overlay, { "--dag-cut": "-35%", duration: 0.62, ease: "power2.inOut" }, 1.99)
    .call(callbacks.onReveal, [], 2.02)
    .to(overlay.querySelector("[data-ambient]"), { opacity: 0, duration: 0.44 }, 2.03)
    .to(overlay.querySelector("[data-rim]"), { opacity: 0, duration: 0.36 }, 2.17)
    .to(finishedMark, { opacity: 1, duration: 0.32 }, 2.19)
    .to(mark, { x: () => measureDestination().x, duration: 0.72, ease: "power2.inOut" }, 2.03)
    .to(mark, {
      y: () => measureDestination().y,
      scale: () => measureDestination().scale,
      duration: 0.72,
      ease: "power3.inOut",
    }, 2.03);

  return timeline.timeScale(1.8);
}
