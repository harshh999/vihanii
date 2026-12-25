"use client";

import React, { Suspense } from "react";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import type { PrintingOption } from "../fibcConfig";

function VihaniLogoPlane({
  width,
  zOffset,
  flip = false,
}: {
  width: number;
  zOffset: number;
  flip?: boolean;
}) {
  const texture = useTexture("/images/logo/vihani-logo-header.png");
  texture.colorSpace = THREE.SRGBColorSpace;
  const logoW = Math.min(0.76, width * 0.68);
  const logoH = logoW * (325 / 922);

  return (
    <mesh
      position={[0, 0.04, flip ? -zOffset : zOffset]}
      rotation={[0, flip ? Math.PI : 0, 0]}
    >
      <planeGeometry args={[logoW, logoH]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.05}
        polygonOffset
        polygonOffsetFactor={-1}
      />
    </mesh>
  );
}

export default function PrintingDecal({
  printing,
  width,
  zOffset,
}: {
  printing: PrintingOption | null;
  width: number;
  zOffset: number;
}) {
  if (!printing || printing === "Unprinted") return null;

  return (
    <Suspense fallback={null}>
      <VihaniLogoPlane width={width} zOffset={zOffset} />
      {printing === "Two Side Logo" && (
        <VihaniLogoPlane width={width} zOffset={zOffset} flip />
      )}
    </Suspense>
  );
}
