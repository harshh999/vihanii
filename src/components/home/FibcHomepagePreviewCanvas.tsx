"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import FibcBagModel from "@/components/fibc/FibcBagModel";
import { DEFAULT_FIBC_CONFIG, type FibcConfiguration } from "@/components/fibc/fibcConfig";

const SHOWCASE_CONFIG: FibcConfiguration = {
  ...DEFAULT_FIBC_CONFIG,
  bagSelection: "Type A / Type B",
  construction: "4-Panel Bag",
  lifting: "Cross Corner Loops",
  filling: "Filling Spout",
  discharge: "Discharge Spout",
  specs: {
    ...DEFAULT_FIBC_CONFIG.specs,
    printing: "One Side Logo",
  },
};

export default function FibcHomepagePreviewCanvas() {
  return (
    <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[430px] rounded-2xl border border-[#E5ECEF] bg-white overflow-hidden shadow-card cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [2.25, 1.55, 2.35], fov: 38 }}
        gl={{ antialias: true }}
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

        <FibcBagModel config={SHOWCASE_CONFIG} />

        <ContactShadows
          position={[0, -0.95, 0]}
          opacity={0.25}
          scale={5}
          blur={2.4}
          far={2.5}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.9}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-secondary-text">
        <span className="bg-white/95 border border-[#E5ECEF] rounded-full px-3 py-1 text-[#005B7F] font-semibold shadow-xs">
          Interactive 3D Preview · Drag to rotate
        </span>
        <span className="hidden sm:inline-block bg-white/95 border border-[#E5ECEF] rounded-full px-3 py-1">
          4-Panel · Cross Corner
        </span>
      </div>
    </div>
  );
}
