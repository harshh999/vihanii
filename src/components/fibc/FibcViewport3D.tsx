"use client";

import React, { useRef, useState, useImperativeHandle, forwardRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw, RefreshCw } from "lucide-react";
import FibcBagModel from "./FibcBagModel";
import type { FibcConfiguration } from "./fibcConfig";

export type CameraPreset = "iso" | "front" | "side" | "top";

export interface FibcViewportHandle {
  captureDesignJpg: () => Promise<string | null>;
}

const CAMERA_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  iso: [2.25, 1.65, 2.35],
  front: [0, 0.25, 3.1],
  side: [3.1, 0.25, 0],
  top: [0, 3.2, 0.01],
};

interface SceneBridge {
  gl: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.Camera;
  controls: OrbitControlsImpl | null;
}

function CameraRig({
  preset,
  resetTick,
  bridgeRef,
}: {
  preset: CameraPreset;
  resetTick: number;
  bridgeRef: React.MutableRefObject<SceneBridge | null>;
}) {
  const { gl, scene, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  React.useEffect(() => {
    bridgeRef.current = {
      gl,
      scene,
      camera,
      controls: controlsRef.current,
    };
  }, [gl, scene, camera, bridgeRef]);

  React.useEffect(() => {
    const pos = CAMERA_POSITIONS[preset];
    camera.position.set(pos[0], pos[1], pos[2]);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
    bridgeRef.current = {
      gl,
      scene,
      camera,
      controls: controlsRef.current,
    };
  }, [preset, resetTick, camera, gl, scene, bridgeRef]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      minDistance={2.0}
      maxDistance={5.0}
      enableDamping
      dampingFactor={0.08}
    />
  );
}

const FibcViewport3D = forwardRef<
  FibcViewportHandle,
  {
    config: FibcConfiguration;
    onResetConfig: () => void;
    showDimensions?: boolean;
  }
>(function FibcViewport3D({ config, onResetConfig, showDimensions = false }, ref) {
  const [preset, setPreset] = useState<CameraPreset>("iso");
  const [resetTick, setResetTick] = useState(0);
  const bridgeRef = useRef<SceneBridge | null>(null);

  useImperativeHandle(ref, () => ({
    captureDesignJpg: async () => {
      const bridge = bridgeRef.current;
      if (!bridge) return null;

      const { gl, scene, camera, controls } = bridge;
      const prevPos = camera.position.clone();
      const prevTarget = controls ? controls.target.clone() : new THREE.Vector3(0, 0, 0);

      try {
        // Position camera to clean 3/4 perspective and wait for render
        const [ix, iy, iz] = CAMERA_POSITIONS.iso;
        camera.position.set(ix, iy, iz);
        if (controls) {
          controls.target.set(0, 0, 0);
          controls.update();
        } else {
          camera.lookAt(0, 0, 0);
        }

        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve())
        );
        gl.render(scene, camera);

        const dataUrl = gl.domElement.toDataURL("image/jpeg", 0.92);
        return dataUrl;
      } catch {
        return null;
      } finally {
        // Restore user camera position
        camera.position.copy(prevPos);
        if (controls) {
          controls.target.copy(prevTarget);
          controls.update();
        }
        gl.render(scene, camera);
      }
    },
  }));

  const handlePreset = (next: CameraPreset) => {
    setPreset(next);
    setResetTick((n) => n + 1);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-[#F8FAFC] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-white border-b border-border">
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: "iso", label: "3/4 View" },
              { id: "front", label: "Front" },
              { id: "side", label: "Side" },
              { id: "top", label: "Top" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => handlePreset(btn.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                preset === btn.id
                  ? "bg-[#005B7F] text-white"
                  : "bg-[#F1F6F8] text-[#263238] hover:bg-[#E5ECEF]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handlePreset("iso")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-white text-[#263238] hover:border-[#005B7F] hover:text-[#005B7F] transition-colors"
            title="Reset Camera"
          >
            <RotateCcw size={12} />
            <span>Reset View</span>
          </button>
          <button
            type="button"
            onClick={onResetConfig}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-white text-[#263238] hover:border-[#005B7F] hover:text-[#005B7F] transition-colors"
            title="Reset All Selections"
          >
            <RefreshCw size={12} />
            <span>Reset Config</span>
          </button>
        </div>
      </div>

      <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[520px] cursor-grab active:cursor-grabbing">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: CAMERA_POSITIONS.iso, fov: 38 }}
          gl={{ preserveDrawingBuffer: true, antialias: true }}
        >
          <color attach="background" args={["#FFFFFF"]} />
          <ambientLight intensity={0.82} />
          <hemisphereLight args={["#FFFFFF", "#E8EEF2", 0.35]} />
          <directionalLight
            position={[4, 6, 5]}
            intensity={1.05}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
            shadow-normalBias={0.025}
          />
          <directionalLight position={[-4, 3, -4]} intensity={0.65} />

          <FibcBagModel config={config} showDimensions={showDimensions} />

          <ContactShadows
            position={[0, -0.95, 0]}
            opacity={0.25}
            scale={5}
            blur={2.4}
            far={2.5}
          />

          <CameraRig preset={preset} resetTick={resetTick} bridgeRef={bridgeRef} />
        </Canvas>

        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-secondary-text">
          <span>Drag to rotate · Scroll / pinch to zoom</span>
          <span className="bg-white/90 border border-border rounded-full px-2.5 py-0.5 text-[#005B7F] font-semibold">
            {config.construction ?? "Empty Cube (Open Top & Bottom)"}
          </span>
        </div>
      </div>
    </div>
  );
});

export default FibcViewport3D;
