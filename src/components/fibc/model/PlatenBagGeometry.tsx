"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagDimensions } from "./textures";

/**
 * Continuous folded webbing strap running vertically from the exact bottom fabric
 * edge (botY) up the front or back face (+Z / -Z), forming a continuous folded
 * lifting loop above topY, and returning cleanly to the same attachment point.
 */
function PlatenFrontBackStrap({
  xPos,
  zFace,
  sz,
  botY,
  topY,
  strapWidth = 0.082,
  strapThickness = 0.013,
  color,
  seamColor,
}: {
  xPos: number;
  zFace: number;
  sz: 1 | -1;
  botY: number;
  topY: number;
  strapWidth?: number;
  strapThickness?: number;
  color: string;
  seamColor: string;
}) {
  const { loopGeo, wallH, midY } = useMemo(() => {
    const startY = topY - 0.06;
    const peakY = topY + 0.22;
    const inwardZ = zFace - sz * 0.06;

    // Continuous folded loop: rises from front/back wall attachment, arches smoothly, returns to exact same attachment
    const pts = [
      new THREE.Vector3(xPos, startY, zFace),
      new THREE.Vector3(xPos, topY + 0.01, zFace),
      new THREE.Vector3(xPos, topY + 0.14, zFace - sz * 0.015),
      new THREE.Vector3(xPos, peakY, (zFace + inwardZ) * 0.5),
      new THREE.Vector3(xPos, topY + 0.14, inwardZ),
      new THREE.Vector3(xPos, topY + 0.01, zFace - sz * 0.01),
      new THREE.Vector3(xPos, startY, zFace),
    ];

    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35);
    const segs = 44;
    const halfWid = strapWidth / 2;
    const halfThk = strapThickness / 2;
    const sideVec = new THREE.Vector3(1, 0, 0);

    const positions: number[] = [];
    const normals: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const binorm = new THREE.Vector3().crossVectors(sideVec, tangent).normalize();

      const c0 = p.clone().addScaledVector(sideVec, -halfWid).addScaledVector(binorm, halfThk);
      const c1 = p.clone().addScaledVector(sideVec, halfWid).addScaledVector(binorm, halfThk);
      const c2 = p.clone().addScaledVector(sideVec, halfWid).addScaledVector(binorm, -halfThk);
      const c3 = p.clone().addScaledVector(sideVec, -halfWid).addScaledVector(binorm, -halfThk);

      positions.push(
        c0.x, c0.y, c0.z,
        c1.x, c1.y, c1.z,
        c2.x, c2.y, c2.z,
        c3.x, c3.y, c3.z
      );

      for (let k = 0; k < 4; k++) {
        normals.push(binorm.x, binorm.y, binorm.z);
      }

      if (i < segs) {
        const base = i * 4;
        const next = (i + 1) * 4;
        for (let f = 0; f < 4; f++) {
          const fNext = (f + 1) % 4;
          const a = base + f;
          const b = base + fNext;
          const c = next + f;
          const d = next + fNext;
          indices.push(a, c, b, b, c, d);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    return {
      loopGeo: geo,
      wallH: topY - botY,
      midY: (topY + botY) / 2,
    };
  }, [xPos, zFace, sz, botY, topY, strapWidth, strapThickness]);

  return (
    <group>
      {/* Vertical webbing strip continuing all the way down to exact bottom fabric edge (botY) */}
      <mesh position={[xPos, midY, zFace]} castShadow receiveShadow>
        <boxGeometry args={[strapWidth, wallH, strapThickness]} />
        <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
      </mesh>

      {/* Vertical stitching line terminating cleanly at botY */}
      <mesh position={[xPos, midY, zFace + sz * (strapThickness / 2 + 0.002)]}>
        <boxGeometry args={[0.008, wallH, 0.004]} />
        <meshStandardMaterial color={seamColor} roughness={0.6} />
      </mesh>

      {/* Continuous folded lifting loop meeting the vertical webbing at top attachment */}
      <mesh geometry={loopGeo} castShadow>
        <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
      </mesh>
    </group>
  );
}

/**
 * Rectangular cuboid Platen Bag construction:
 * - Straight vertical walls and rectangular faces (no tapering, no cylindrical top)
 * - Two vertical webbing strips on front (+Z) and two on back (-Z), extending to botY
 * - Continuous folded lifting loops with no gaps
 */
export default function PlatenBagGeometry({
  dims,
}: {
  dims: BagDimensions;
  hasClosedTopDeck?: boolean;
  hasClosedBottomDeck?: boolean;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, wovenTex, seamColor, strapColor, roughness } =
    dims;

  const corners: Array<{ sx: 1 | -1; sz: 1 | -1 }> = [
    { sx: 1, sz: 1 },
    { sx: -1, sz: 1 },
    { sx: 1, sz: -1 },
    { sx: -1, sz: -1 },
  ];

  const frontBackX = [-halfW * 0.56, halfW * 0.56];

  return (
    <group>
      {/* Straight rectangular cuboid walls */}
      <mesh position={[0, 0, halfD - wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, wallT]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} metalness={0.03} />
      </mesh>
      <mesh position={[0, 0, -halfD + wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, wallT]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} metalness={0.03} />
      </mesh>
      <mesh position={[halfW - wallT / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, h, d - wallT * 2]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} metalness={0.03} />
      </mesh>
      <mesh position={[-halfW + wallT / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, h, d - wallT * 2]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} metalness={0.03} />
      </mesh>

      {/* Closed top & bottom rectangular panels */}
      <mesh position={[0, topY - wallT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w - wallT, wallT, d - wallT]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} />
      </mesh>
      <mesh position={[0, botY + wallT / 2, 0]} receiveShadow>
        <boxGeometry args={[w - wallT, wallT, d - wallT]} />
        <meshStandardMaterial map={wovenTex} roughness={roughness} />
      </mesh>

      {/* Reinforced corner seams extending cleanly to botY */}
      {corners.map(({ sx, sz }, idx) => (
        <mesh
          key={`platen-corner-seam-${idx}`}
          position={[sx * (halfW - 0.004), 0, sz * (halfD - 0.004)]}
        >
          <boxGeometry args={[0.016, h, 0.016]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
      ))}

      {/* Two vertical webbing strips on front (+Z) and two on back (-Z), NO straps on left/right faces */}
      {frontBackX.map((xPos, idx) => (
        <React.Fragment key={`platen-fb-${idx}`}>
          <PlatenFrontBackStrap
            xPos={xPos}
            zFace={halfD + 0.006}
            sz={1}
            botY={botY}
            topY={topY}
            color={strapColor}
            seamColor="#DCE8EF"
          />
          <PlatenFrontBackStrap
            xPos={xPos}
            zFace={-halfD - 0.006}
            sz={-1}
            botY={botY}
            topY={topY}
            color={strapColor}
            seamColor="#DCE8EF"
          />
        </React.Fragment>
      ))}
    </group>
  );
}
