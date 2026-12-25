"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagDimensions } from "./textures";

/**
 * Continuous flat strap-end lifting loop at a bag edge (z = sz * halfD)
 * starting and ending cleanly right at the strap & bag edge.
 */
function PlatenStrapEndLoop({
  xPos,
  sz,
  halfD,
  topY,
  strapWidth = 0.082,
  strapThickness = 0.013,
  color,
}: {
  xPos: number;
  sz: 1 | -1;
  halfD: number;
  topY: number;
  strapWidth?: number;
  strapThickness?: number;
  color: string;
}) {
  const loopGeo = useMemo(() => {
    const zEdge = sz * (halfD + 0.006);
    const pts = [
      new THREE.Vector3(xPos, topY - 0.04, zEdge),
      new THREE.Vector3(xPos, topY + 0.01, zEdge),
      new THREE.Vector3(xPos, topY + 0.14, zEdge + sz * 0.055),
      new THREE.Vector3(xPos, topY + 0.21, zEdge),
      new THREE.Vector3(xPos, topY + 0.14, zEdge - sz * 0.055),
      new THREE.Vector3(xPos, topY + 0.01, zEdge - sz * 0.014),
      new THREE.Vector3(xPos, topY - 0.04, zEdge),
    ];

    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35);
    const segs = 36;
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
    return geo;
  }, [xPos, sz, halfD, topY, strapWidth, strapThickness]);

  return (
    <mesh geometry={loopGeo} castShadow>
      <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
    </mesh>
  );
}

/**
 * Length-oriented Platen Bag lifting strap:
 * Runs along the full LENGTH (Z-axis) across the top surface and down both end walls
 * to botY, with 2 strap-end loops (1 at start +Z edge, 1 at end -Z edge).
 */
function PlatenLengthwiseStrap({
  xPos,
  halfD,
  botY,
  topY,
  strapWidth = 0.082,
  strapThickness = 0.013,
  color,
  seamColor,
}: {
  xPos: number;
  halfD: number;
  botY: number;
  topY: number;
  strapWidth?: number;
  strapThickness?: number;
  color: string;
  seamColor: string;
}) {
  const wallH = topY - botY;
  const midY = (topY + botY) / 2;

  return (
    <group>
      {/* Vertical webbing strips on front (+Z) & back (-Z) continuing to exact bottom fabric edge (botY) */}
      <mesh position={[xPos, midY, halfD + 0.006]} castShadow>
        <boxGeometry args={[strapWidth, wallH, strapThickness]} />
        <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
      </mesh>
      <mesh position={[xPos, midY, -halfD - 0.006]} castShadow>
        <boxGeometry args={[strapWidth, wallH, strapThickness]} />
        <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
      </mesh>

      {/* Vertical stitching lines terminating cleanly at botY */}
      <mesh position={[xPos, midY, halfD + 0.006 + strapThickness / 2 + 0.002]}>
        <boxGeometry args={[0.008, wallH, 0.004]} />
        <meshStandardMaterial color={seamColor} roughness={0.6} />
      </mesh>
      <mesh position={[xPos, midY, -halfD - 0.006 - strapThickness / 2 - 0.002]}>
        <boxGeometry args={[0.008, wallH, 0.004]} />
        <meshStandardMaterial color={seamColor} roughness={0.6} />
      </mesh>

      {/* Two strap-end loops: one at the starting (+Z) edge and one at the ending (-Z) edge */}
      <PlatenStrapEndLoop
        xPos={xPos}
        sz={1}
        halfD={halfD}
        topY={topY}
        strapWidth={strapWidth}
        strapThickness={strapThickness}
        color={color}
      />
      <PlatenStrapEndLoop
        xPos={xPos}
        sz={-1}
        halfD={halfD}
        topY={topY}
        strapWidth={strapWidth}
        strapThickness={strapThickness}
        color={color}
      />
    </group>
  );
}

/**
 * Rectangular cuboid Platen Bag construction with two continuous lifting straps
 * oriented along the LENGTH of the bag and 4 strap-end loops (2 per strap).
 */
export default function PlatenBagGeometry({
  dims,
}: {
  dims: BagDimensions;
  hasClosedTopDeck?: boolean;
  hasClosedBottomDeck?: boolean;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, fabricMaterial, seamColor, strapColor } =
    dims;

  const corners: Array<{ sx: 1 | -1; sz: 1 | -1 }> = [
    { sx: 1, sz: 1 },
    { sx: -1, sz: 1 },
    { sx: 1, sz: -1 },
    { sx: -1, sz: -1 },
  ];

  const strapXPositions = [-halfW * 0.54, halfW * 0.54];

  return (
    <group>
      {/* Straight rectangular cuboid walls */}
      <mesh position={[0, 0, halfD - wallT / 2]} castShadow material={fabricMaterial}>
        <boxGeometry args={[w, h, wallT]} />
      </mesh>
      <mesh position={[0, 0, -halfD + wallT / 2]} castShadow material={fabricMaterial}>
        <boxGeometry args={[w, h, wallT]} />
      </mesh>
      <mesh position={[halfW - wallT / 2, 0, 0]} castShadow material={fabricMaterial}>
        <boxGeometry args={[wallT, h, d - wallT * 2]} />
      </mesh>
      <mesh position={[-halfW + wallT / 2, 0, 0]} castShadow material={fabricMaterial}>
        <boxGeometry args={[wallT, h, d - wallT * 2]} />
      </mesh>

      {/* Closed bottom rectangular panel (top remains completely open) */}
      <mesh position={[0, botY + wallT / 2, 0]} material={fabricMaterial}>
        <boxGeometry args={[w - wallT, wallT, d - wallT]} />
      </mesh>
      {/* Dark interior recess on bottom floor visible through the open top */}
      <mesh position={[0, botY + wallT + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w - wallT * 2.2, d - wallT * 2.2]} />
        <meshStandardMaterial color="#0D1114" roughness={0.95} side={THREE.DoubleSide} />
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

      {/* Two length-oriented lifting straps with 4 strap-end loops total */}
      {strapXPositions.map((xPos, idx) => (
        <PlatenLengthwiseStrap
          key={`platen-len-strap-${idx}`}
          xPos={xPos}
          halfD={halfD}
          botY={botY}
          topY={topY}
          color={strapColor}
          seamColor="#DCE8EF"
        />
      ))}
    </group>
  );
}
