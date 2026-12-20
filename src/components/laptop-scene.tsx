"use client";

import { Suspense, useLayoutEffect, useRef } from "react";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import {
  type Mesh, type MeshBasicMaterial, type PerspectiveCamera, type Texture,
  SRGBColorSpace, TextureLoader,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import type { WorkPreview } from "@/data/work-gallery";
import view from "@/data/laptop-view.json";
import { type PreviewPose, type PreviewRenderer } from "./work-projection";

type Props = {
  previews: WorkPreview[];
  onRenderer: (renderer: PreviewRenderer | null) => void;
  onFallback: () => void;
};

const position = view.camera.position as [number, number, number];
const target = view.camera.target as [number, number, number];
const screen = view.screen;
// The canvas has extra room above the model without changing its framing.
const canvasOverscan = 0.15;

function Laptop({ previews, onRenderer, onFallback }: Props) {
  const model = useLoader(GLTFLoader, "/media/selected-work/laptop.glb", (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const { camera, gl, invalidate, size } = useThree();
  const planes = useRef<(Mesh | null)[]>([]);

  useLayoutEffect(() => {
    const fixedCamera = camera as PerspectiveCamera;
    const frameHeight = size.height / (1 + canvasOverscan);
    fixedCamera.setViewOffset(size.width, frameHeight, 0, frameHeight - size.height, size.width, size.height);
    fixedCamera.lookAt(...target);
    invalidate();
  }, [camera, invalidate, size.height, size.width]);

  useLayoutEffect(() => {
    const textures = new Map<number, Texture>();
    const loader = new TextureLoader();
    let disposed = false;
    let preparation: Promise<boolean> | undefined;

    function paint(plane: Mesh, index: number, pose: PreviewPose) {
      const texture = textures.get(index);
      if (!texture || pose.opacity <= .001) {
        const wasVisible = plane.visible;
        plane.visible = false;
        return wasVisible;
      }
      const material = plane.material as MeshBasicMaterial;
      const x = pose.x * screen.width;
      const y = pose.y * screen.height;
      const z = pose.depth * screen.height;
      if (plane.visible && material.map === texture && material.opacity === pose.opacity
        && plane.position.x === x && plane.position.y === y && plane.position.z === z && plane.scale.x === pose.scale) {
        return false;
      }
      plane.visible = true;
      if (material.map !== texture) {
        material.map = texture;
        material.needsUpdate = true;
      }
      material.opacity = pose.opacity;
      plane.renderOrder = Math.round(pose.depth * 1000);
      plane.position.set(x, y, z);
      plane.scale.setScalar(pose.scale);
      return true;
    }

    function loseContext(event: Event) {
      event.preventDefault();
      onFallback();
    }

    function prepareTexture(preview: WorkPreview, index: number) {
      return loader.loadAsync(preview.image).then((texture) => {
        if (disposed) {
          texture.dispose();
          return false;
        }
        const sourceRatio = texture.image.width / texture.image.height;
        const screenRatio = screen.width / screen.height;
        texture.repeat.set(Math.min(1, screenRatio / sourceRatio), Math.min(1, sourceRatio / screenRatio));
        texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
        texture.needsUpdate = true;
        textures.set(index, texture);
        return true;
      }, () => false);
    }

    gl.domElement.addEventListener("webglcontextlost", loseContext);
    onRenderer({
      prepare() {
        preparation ??= Promise.all(previews.map(prepareTexture)).then((results) => results.every(Boolean));
        return preparation;
      },
      paint(poses) {
        let changed = false;
        poses.forEach((pose, index) => {
          const plane = planes.current[index];
          if (plane && paint(plane, index, pose)) changed = true;
        });
        if (changed) invalidate();
      },
    });
    invalidate();

    return () => {
      disposed = true;
      gl.domElement.removeEventListener("webglcontextlost", loseContext);
      onRenderer(null);
      textures.forEach((texture) => texture.dispose());
    };
  }, [gl, invalidate, onFallback, onRenderer, previews]);

  return (
    <>
      <hemisphereLight args={["#f4f5ff", "#343645", 1.3]} />
      <directionalLight position={[4, 9, 6]} color="#f5f5ff" intensity={2.5} />
      <directionalLight position={[-7, 6, -3]} color="#bac7e4" intensity={2.4} />
      <directionalLight position={[0, 3, 8]} color="#e4ebfe" intensity={0.7} />
      <primitive object={model.scene} />
      <group position={screen.position as [number, number, number]} rotation={[screen.angle, 0, 0]}>
        {previews.map((preview, index) => (
          <mesh key={preview.id} ref={(mesh) => { planes.current[index] = mesh; }} visible={false}>
            <planeGeometry args={[screen.width, screen.height]} />
            <meshBasicMaterial transparent depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function LaptopScene(props: Props) {
  return (
    <Canvas
      aria-hidden="true"
      style={{ position: "absolute", top: `-${canvasOverscan * 100}%`, height: `${(1 + canvasOverscan) * 100}%` }}
      camera={{ position, fov: view.camera.fov, near: 0.1, far: 100 }}
      dpr={[1, 1.4]}
      frameloop="demand"
      // Screen links are HTML, so scroll position is irrelevant to canvas sizing.
      resize={{ scroll: false, offsetSize: true }}
      fallback={null}
    >
      <Suspense fallback={null}><Laptop {...props} /></Suspense>
    </Canvas>
  );
}
