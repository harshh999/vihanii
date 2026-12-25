"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { FillingOption } from "../fibcConfig";
import type { BagDimensions } from "./textures";

/**
 * Flexible woven polypropylene top flap lid permanently hinged along the back edge (-Z)
 * and lifted upward at ~30 degrees so the open top and dark interior are clearly visible.
 */
function PartiallyOpenFlapTop({
  w,
  d,
  halfW,
  halfD,
  isCircular,
  wovenTex,
  seamColor,
  roughness,
}: {
  w: number;
  d: number;
  halfW: number;
  halfD: number;
  isCircular: boolean;
  wovenTex: THREE.CanvasTexture;
  seamColor: string;
  roughness: number;
}) {
  const flapW = isCircular ? halfW * 1.44 : w * 0.96;
  const flapD = isCircular ? halfW * 1.56 : d * 0.96;
  const hingeZ = isCircular ? -halfW * 0.72 : -(halfD - 0.018);
  const thickness = 0.016;

  const flapGeo = useMemo(() => {
    const geo = new THREE.BoxGeometry(flapW, thickness, flapD, 16, 1, 14);
    // Shift so back hinge edge sits at z = 0 and front free edge extends to z = +flapD
    geo.translate(0, thickness / 2, flapD / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const u = flapW > 0 ? x / (flapW / 2) : 0; // -1..1
      const v = flapD > 0 ? z / flapD : 0; // 0 (hinge) .. 1 (free front edge)

      // Subtle natural fabric drape/sag toward free front edge + gentle textile ripple
      const sag = -0.022 * v * v * (0.65 + 0.35 * u * u);
      const fold = 0.005 * Math.sin(u * Math.PI * 2.5) * v;
      pos.setY(i, y + sag + fold);
    }
    geo.computeVertexNormals();
    return geo;
  }, [flapW, flapD, thickness]);

  return (
    <group position={[0, 0.004, hingeZ]}>
      {/* Stitched fabric hinge seam sewn permanently to the back top rim */}
      <mesh position={[0, 0.006, 0.01]}>
        <boxGeometry args={[flapW * 0.98, 0.014, 0.022]} />
        <meshStandardMaterial color={seamColor} roughness={0.65} />
      </mesh>

      {/* Partially raised (~30 deg) flexible woven PP lid */}
      <group rotation={[-0.52, 0, 0]}>
        <mesh geometry={flapGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={wovenTex}
            roughness={roughness}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Subtle stitched hem along the free front edge of the flap */}
        <mesh position={[0, -0.012, flapD - 0.008]}>
          <boxGeometry args={[flapW * 0.99, 0.012, 0.012]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
      </group>
    </group>
  );
}

export default function TopGeometry({
  filling,
  dims,
}: {
  filling: FillingOption | null;
  dims: BagDimensions;
}) {
  if (!filling || filling === "Open Top") return null;

  const { w, d, halfW, halfD, topY, isCircular, wovenTex, strapColor, seamColor, roughness } =
    dims;

  return (
    <group position={[0, topY, 0]}>
      {filling === "Duffle Top (Skirt Top)" && (
        <group>
          {/* Lower skirt rising seamlessly from top rim */}
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry
              args={[halfW * 0.56, isCircular ? halfW * 0.96 : halfW * 0.98, 0.24, 28, 1, true]}
            />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          {/* Gathered upper flare above tie-cord */}
          <mesh position={[0, 0.26, 0]} castShadow>
            <cylinderGeometry
              args={[halfW * 0.68, halfW * 0.54, 0.08, 28, 1, true]}
            />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          {/* Drawstring tie-cord */}
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[halfW * 0.56, 0.014, 10, 32]} />
            <meshStandardMaterial color={strapColor} roughness={0.55} />
          </mesh>
        </group>
      )}

      {filling === "Flap Top" && (
        <PartiallyOpenFlapTop
          w={w}
          d={d}
          halfW={halfW}
          halfD={halfD}
          isCircular={isCircular}
          wovenTex={wovenTex}
          seamColor={seamColor}
          roughness={roughness}
        />
      )}

      {filling === "Filling Spout" && (
        <group>
          <mesh position={[0, 0.13, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.18, 0.28, 24, 1, true]} />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.152, 0.172, 0.278, 24, 1, true]} />
            <meshStandardMaterial color="#0D1114" side={THREE.BackSide} roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.01, 8, 24]} />
            <meshStandardMaterial color={seamColor} />
          </mesh>
          <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.168, 0.01, 8, 24]} />
            <meshStandardMaterial color={strapColor} />
          </mesh>
        </group>
      )}

      {filling === "Filling Spout with Conical Top" && (
        <group>
          {/* Conical top deck seamlessly meeting bag perimeter */}
          <mesh
            position={[0, 0.09, 0]}
            rotation={[0, isCircular ? 0 : Math.PI / 4, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[
                0.18,
                isCircular ? halfW * 0.96 : halfW * 1.38,
                0.2,
                isCircular ? 32 : 4,
              ]}
            />
            <meshStandardMaterial map={wovenTex} roughness={roughness} />
          </mesh>
          {/* Central spout rising from conical apex */}
          <mesh position={[0, 0.27, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.17, 0.2, 24, 1, true]} />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          <mesh position={[0, 0.27, 0]}>
            <cylinderGeometry args={[0.142, 0.162, 0.198, 24, 1, true]} />
            <meshStandardMaterial color="#0D1114" side={THREE.BackSide} roughness={0.95} />
          </mesh>
        </group>
      )}
    </group>
  );
}
