"use client";

import { useRef, type ReactNode } from "react";

export function ProjectPreview({ children, videoSrc }: { children: ReactNode; videoSrc?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  function play() {
    if (!videoSrc || !video.current || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const element = video.current;
    if (!element.getAttribute("src")) element.src = videoSrc;
    void element.play().catch(() => frame.current?.removeAttribute("data-playing"));
  }

  function stop() {
    frame.current?.removeAttribute("data-playing");
    video.current?.pause();
  }

  return (
    <div className="project-preview" ref={frame} onPointerEnter={play} onPointerLeave={stop}>
      {children}
      {videoSrc && <video muted loop playsInline preload="none" aria-hidden="true" ref={video} onPlaying={() => frame.current?.setAttribute("data-playing", "")} />}
    </div>
  );
}
