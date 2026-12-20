"use client";

import { Component, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { workPreviews } from "@/data/work-gallery";
import { ShootingStars } from "./shooting-stars";
import { LaptopPoster, screenOutline } from "./laptop-poster";
import { createPreviewSequence, initialPreviews, WorkScrollContext, type PreviewPose, type PreviewRenderer } from "./work-projection";
import "./selected-works.css";

const LaptopScene = dynamic(() => import("./laptop-scene"), { ssr: false });
const wideMotion = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";
const count = workPreviews.length;
const initial = initialPreviews(count);

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SelectedWorks() {
  const root = useRef<HTMLElement>(null);
  const poster = useRef<PreviewRenderer>(null);
  const scene = useRef<PreviewRenderer>(null);
  const poses = useRef<readonly PreviewPose[]>(initial);
  const sceneReady = useRef(false);
  const sceneFailed = useRef(false);
  const sceneVisible = useRef(false);
  const inView = useRef(false);
  const activeIndex = useRef(0);
  const workScroll = useContext(WorkScrollContext);
  const [index, setIndex] = useState(0);
  const [loadScene, setLoadScene] = useState(false);
  const [live, setLive] = useState(false);
  const preview = workPreviews[index];

  const renderPreview = useCallback(() => {
    if (!inView.current) return;
    if (sceneReady.current && scene.current) {
      scene.current.paint(poses.current);
      if (!sceneVisible.current) {
        sceneVisible.current = true;
        setLive(true);
      }
    } else {
      poster.current?.paint(poses.current);
    }
  }, []);

  const showPoster = useCallback(() => {
    sceneReady.current = false;
    sceneVisible.current = false;
    setLive(false);
    renderPreview();
  }, [renderPreview]);

  const disableScene = useCallback(() => {
    sceneFailed.current = true;
    showPoster();
    setLoadScene(false);
  }, [showPoster]);

  const registerScene = useCallback((renderer: PreviewRenderer | null) => {
    scene.current = renderer;
    if (!renderer) return;
    void renderer.prepare().then((ready) => {
      if (scene.current !== renderer) return;
      if (!ready) {
        disableScene();
        return;
      }
      sceneReady.current = true;
      renderPreview();
    });
  }, [disableScene, renderPreview]);

  const registerPoster = useCallback((renderer: PreviewRenderer | null) => {
    poster.current = renderer;
    renderer?.paint(poses.current);
    if (inView.current) void renderer?.prepare();
  }, []);

  useLayoutEffect(() => {
    if (!workScroll) return;
    const timeline = createPreviewSequence(count, (nextPoses, nextIndex) => {
      poses.current = nextPoses;
      if (nextIndex !== activeIndex.current) {
        activeIndex.current = nextIndex;
        setIndex(nextIndex);
      }
      renderPreview();
    });
    workScroll((progress) => { timeline.progress(progress); });
    return () => {
      workScroll(null);
      timeline.kill();
    };
  }, [renderPreview, workScroll]);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const media = window.matchMedia(wideMotion);
    let near = false;
    const updateMotion = () => {
      if (!media.matches) {
        showPoster();
        setLoadScene(false);
      } else if (near && !sceneFailed.current) {
        setLoadScene(true);
      }
    };
    const preload = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      section.toggleAttribute("data-near", near);
      if (near) {
        void poster.current?.prepare();
        if (!sceneVisible.current) poster.current?.paint(poses.current);
      }
      updateMotion();
    }, { rootMargin: "300px 0px" });
    const visibility = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (inView.current) {
        void poster.current?.prepare();
        renderPreview();
      }
    });
    preload.observe(section);
    visibility.observe(section);
    media.addEventListener("change", updateMotion);
    return () => {
      preload.disconnect();
      visibility.disconnect();
      media.removeEventListener("change", updateMotion);
    };
  }, [renderPreview, showPoster]);

  return (
    <div id="work" className="portfolio-work" data-sequence={count > 1 || undefined}>
      <section ref={root} className="selected-works" aria-labelledby="work-title">
        <div className="selected-works__reflection" aria-hidden="true" />
        <ShootingStars />
        <div className="frame selected-works__frame">
          <h2 id="work-title" className="selected-works__heading">
            <span><span className="selected-works__word">Selected</span></span>{" "}
            <span><span className="selected-works__word">Works</span></span>
          </h2>
          <div className="selected-works__device" data-live={live || undefined}>
            <div className="selected-works__laptop">
              <LaptopPoster previews={workPreviews} onRenderer={registerPoster} />
              {loadScene && (
                <div className="selected-works__webgl" aria-hidden="true">
                  <SceneBoundary onFailure={disableScene}>
                    <LaptopScene previews={workPreviews} onRenderer={registerScene} onFallback={disableScene} />
                  </SceneBoundary>
                </div>
              )}
              {preview.href && <Link
                href={preview.href}
                className="selected-works__screen-link"
                style={{ clipPath: screenOutline }}
                aria-label={`View ${preview.title}`}
              />}
            </div>
          </div>
          <div className="selected-works__info">
            {preview.category && <p className="selected-works__category">{preview.category}</p>}
            <h3>{preview.title}</h3>
            <p>{preview.description}</p>
            {preview.technologies.length > 0 && <p>{preview.technologies.join(" · ")}</p>}
            <div className="selected-works__links">
              {preview.href && <Link href={preview.href}>View project <span aria-hidden="true">↗</span></Link>}
              <a href="#project-archive">Project archive <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          {count > 1 && (
            <p className="selected-works__progress" aria-label={`Project ${index + 1} of ${count}`}>
              {String(index + 1).padStart(2, "0")} <span>/</span> {String(count).padStart(2, "0")}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
