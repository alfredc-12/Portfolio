"use client";

import { useLayoutEffect, useRef } from "react";
import type { WorkPreview } from "@/data/work-gallery";
import view from "@/data/laptop-view.json";
import { type PreviewPose, type PreviewRenderer } from "./work-projection";

const planeWidth = 960;
const planeHeight = 600;
const poster = "/media/selected-work/laptop-poster.webp";

function displayProjection() {
  const [topLeft, topRight, bottomRight, bottomLeft] = view.screen.corners;
  const dx1 = topRight[0] - bottomRight[0];
  const dy1 = topRight[1] - bottomRight[1];
  const dx2 = bottomLeft[0] - bottomRight[0];
  const dy2 = bottomLeft[1] - bottomRight[1];
  const dx3 = topLeft[0] - topRight[0] + bottomRight[0] - bottomLeft[0];
  const dy3 = topLeft[1] - topRight[1] + bottomRight[1] - bottomLeft[1];
  const determinant = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / determinant;
  const h = (dx1 * dy3 - dx3 * dy1) / determinant;
  const a = topRight[0] * (1 + g) - topLeft[0];
  const b = bottomLeft[0] * (1 + h) - topLeft[0];
  const d = topRight[1] * (1 + g) - topLeft[1];
  const e = bottomLeft[1] * (1 + h) - topLeft[1];

  return `matrix3d(${[
    a / planeWidth, d / planeWidth, 0, g / planeWidth,
    b / planeHeight, e / planeHeight, 0, h / planeHeight,
    0, 0, 1, 0, topLeft[0], topLeft[1], 0, 1,
  ].join(",")})`;
}

const projected = { width: planeWidth, height: planeHeight, transform: displayProjection() };
export const screenOutline = `polygon(${view.screen.corners.map(([x, y]) => `${x / view.width * 100}% ${y / view.height * 100}%`).join(",")})`;

function imageUrl(source: string) {
  return `url(${JSON.stringify(source)})`;
}

function paint(element: HTMLElement, layer: HTMLElement, pose: PreviewPose) {
  element.style.opacity = String(pose.opacity);
  element.style.transform = `translate3d(${pose.x * planeWidth}px, ${-pose.y * planeHeight}px, 0) scale(${pose.scale * (1 + pose.depth * 0.34)})`;
  layer.style.zIndex = String(pose.depth < 0 ? Number(pose.depth > -.24) : 3 + Math.round(pose.depth * 10));
}

type Props = { previews: WorkPreview[]; onRenderer: (renderer: PreviewRenderer | null) => void };

export function LaptopPoster({ previews, onRenderer }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const planes = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const posterRoot = root.current;
    if (!posterRoot) return;

    const scale = (width: number) => {
      posterRoot.style.setProperty("--poster-scale", String(width / view.width));
      posterRoot.dataset.positioned = "true";
    };
    scale(posterRoot.clientWidth);
    const resize = new ResizeObserver(([entry]) => scale(entry.contentRect.width));
    resize.observe(posterRoot);

    let preparation: Promise<boolean> | undefined;
    onRenderer({
      prepare() {
        preparation ??= Promise.all(previews.map(({ image: source }, index) => {
          const element = planes.current[index];
          if (element) element.style.backgroundImage = imageUrl(source);
          const image = new Image();
          image.src = source;
          return image.decode().then(() => true, () => false);
        })).then((results) => results.every(Boolean));
        return preparation;
      },
      paint(poses) {
        poses.forEach((pose, index) => {
          const plane = planes.current[index];
          const layer = layers.current[index];
          if (plane && layer) paint(plane, layer, pose);
        });
      },
    });

    return () => {
      resize.disconnect();
      onRenderer(null);
    };
  }, [onRenderer, previews]);

  return (
    <div ref={root} className="laptop-poster" aria-hidden="true">
      <div className="laptop-poster__shell" style={{ backgroundImage: imageUrl(poster) }} />
      {previews.map((preview, index) => (
        <div className="laptop-poster__plane" key={preview.id} ref={(element) => { layers.current[index] = element; }} style={index ? undefined : { zIndex: 3 }}>
          <div className="laptop-poster__coordinates">
            <div className="laptop-poster__projection" style={projected}>
              <div
                ref={(element) => { planes.current[index] = element; }}
                className="laptop-poster__preview"
                style={index ? { opacity: 0 } : { backgroundImage: imageUrl(preview.image) }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
