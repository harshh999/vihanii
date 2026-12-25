"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { FillingOption } from "../fibcConfig";
import type { BagDimensions } from "./textures";

/**
 * Square open-top duffle skirt structure:
 * - Starts flush at the top edge of the default bag body (topY)
 * - Four upright fabric walls taper symmetrically inward to a narrower square neck
 * - Extends vertically to form the accessible square open top with a drawstring tie
 * - Keeps all lifting handles outside the skirt clearly visible
 */
function DuffleSkirtTop({
  w,
  d,
  halfW,
  halfD,
  isCircular,
  wovenTex,
  strapColor,
  roughness,
}: {
  w: number;
  d: number;
  halfW: number;
  halfD: number;
  isCircular: boolean;
  wovenTex: THREE.CanvasTexture;
  strapColor: string;
  roughness: number;
}) {
  const skirtH = 0.28;
  const neckRatio = 0.66;

  const skirtGeo = useMemo(() => {
    if (isCircular) return null;

    const segsPerSide = 12;
    const perimSegs = segsPerSide * 4;
    const hSegs = 10;

    // Generate perimeter points on a unit square [-1, 1]^2
    const unitPerim: Array<[number, number]> = [];
    for (let i = 0; i < segsPerSide; i++) {
      const f = i / segsPerSide;
      unitPerim.push([-1 + 2 * f, 1]); // Front (+Z)
    }
    for (let i = 0; i < segsPerSide; i++) {
      const f = i / segsPerSide;
      unitPerim.push([1, 1 - 2 * f]); // Right (+X)
    }
    for (let i = 0; i < segsPerSide; i++) {
      const f = i / segsPerSide;
      unitPerim.push([1 - 2 * f, -1]); // Back (-Z)
    }
    for (let i = 0; i < segsPerSide; i++) {
      const f = i / segsPerSide;
      unitPerim.push([-1, -1 + 2 * f]); // Left (-X)
    }

    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let iy = 0; iy <= hSegs; iy++) {
      const ny = iy / hSegs; // 0 at bag top rim -> 1 at skirt top opening
      const y = ny * skirtH;

      // Taper inward symmetrically from ny=0 (0.96) to ny=0.55 (neckRatio), then upright vertical neck
      let taper: number;
      if (ny < 0.55) {
        const k = ny / 0.55;
        const smooth = k * k * (3 - 2 * k);
        taper = 0.96 + (neckRatio - 0.96) * smooth;
      } else {
        taper = neckRatio;
      }

      for (let ip = 0; ip <= perimSegs; ip++) {
        const idx = ip % perimSegs;
        const [ux, uz] = unitPerim[idx];
        const u = ip / perimSegs;

        // Subtle natural fabric folds along the tapered skirt
        const fold =
          0.006 * Math.sin(u * Math.PI * 16) * Math.sin(ny * Math.PI);
        const x = ux * (halfW * taper + fold);
        const z = uz * (halfD * taper + fold);

        positions.push(x, y, z);
        uvs.push(u * 4, ny);
      }
    }

    const stride = perimSegs + 1;
    for (let iy = 0; iy < hSegs; iy++) {
      for (let ip = 0; ip < perimSegs; ip++) {
        const a = iy * stride + ip;
        const b = a + 1;
        const c = a + stride;
        const dIdx = c + 1;
        indices.push(a, b, c, b, dIdx, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [halfW, halfD, isCircular, skirtH, neckRatio]);

  if (isCircular) {
    return (
      <group>
        <mesh position={[0, skirtH / 2, 0]} castShadow>
          <cylinderGeometry
            args={[halfW * 0.66, halfW * 0.95, skirtH, 32, 1, true]}
          />
          <meshStandardMaterial
            map={wovenTex}
            side={THREE.DoubleSide}
            roughness={roughness}
          />
        </mesh>
        <mesh position={[0, skirtH * 0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[halfW * 0.67, 0.008, 8, 32]} />
          <meshStandardMaterial color={strapColor} roughness={0.65} />
        </mesh>
      </group>
    );
  }

  const drawY = skirtH * 0.68;
  const neckHalfW = halfW * neckRatio;
  const neckHalfD = halfD * neckRatio;
  const neckW = w * neckRatio;
  const neckD = d * neckRatio;

  return (
    <group>
      {skirtGeo && (
        <mesh geometry={skirtGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={wovenTex}
            side={THREE.DoubleSide}
            roughness={roughness}
          />
        </mesh>
      )}

      {/* Horizontal drawstring-style tie cord around the narrower square neck */}
      <mesh position={[0, drawY, neckHalfD + 0.005]}>
        <boxGeometry args={[neckW + 0.012, 0.011, 0.01]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, drawY, -neckHalfD - 0.005]}>
        <boxGeometry args={[neckW + 0.012, 0.011, 0.01]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[neckHalfW + 0.005, drawY, 0]}>
        <boxGeometry args={[0.01, 0.011, neckD + 0.012]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[-neckHalfW - 0.005, drawY, 0]}>
        <boxGeometry args={[0.01, 0.011, neckD + 0.012]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>

      {/* Loose front tie-cord ends */}
      <mesh position={[-0.018, drawY - 0.042, neckHalfD + 0.014]} rotation={[0.14, 0, 0.18]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.085, 8]} />
        <meshStandardMaterial color={strapColor} roughness={0.75} />
      </mesh>
      <mesh position={[0.018, drawY - 0.045, neckHalfD + 0.014]} rotation={[0.14, 0, -0.22]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.09, 8]} />
        <meshStandardMaterial color={strapColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

/**
 * Braided fabric tie-cord wrapped around a spout neck with hanging cord tails.
 */
function SpoutNeckTie({
  y,
  radius,
  color,
}: {
  y: number;
  radius: number;
  color: string;
}) {
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.0075, 8, 24]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
      <mesh position={[-0.014, -0.04, radius + 0.008]} rotation={[0.18, 0, 0.2]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.085, 8]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
      <mesh position={[0.014, -0.042, radius + 0.008]} rotation={[0.18, 0, -0.24]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.09, 8]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
    </group>
  );
}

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
        <DuffleSkirtTop
          w={w}
          d={d}
          halfW={halfW}
          halfD={halfD}
          isCircular={isCircular}
          wovenTex={wovenTex}
          strapColor={strapColor}
          roughness={roughness}
        />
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
          <SpoutNeckTie y={0.18} radius={0.172} color={strapColor} />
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
          <SpoutNeckTie y={0.3} radius={0.16} color={strapColor} />
        </group>
      )}
    </group>
  );
}
