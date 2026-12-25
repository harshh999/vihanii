"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagDimensions } from "./textures";

/**
 * Flexible woven polypropylene panel for the Container Bag.
 */
function ContainerFabricPanel({
  width,
  height,
  thickness,
  wovenTex,
  roughness,
  bulge = 0.014,
}: {
  width: number;
  height: number;
  thickness: number;
  wovenTex: THREE.CanvasTexture;
  roughness: number;
  bulge?: number;
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(width, height, thickness, 16, 10, 1);
    const pos = geo.attributes.position;
    const hw = width / 2;
    const hh = height / 2;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const nx = hw > 0 ? x / hw : 0;
      const ny = hh > 0 ? y / hh : 0;
      const edgeMask = Math.max(0, 1 - nx * nx) * Math.max(0, 1 - ny * ny);
      const crease =
        0.0024 * Math.sin(nx * Math.PI * 3.5 + ny * 1.4) * Math.cos(ny * Math.PI * 2.5);
      const offset = (bulge * edgeMask + crease * edgeMask) * (z >= 0 ? 1 : 0.3);
      pos.setZ(i, z + offset);
    }

    geo.computeVertexNormals();
    return geo;
  }, [width, height, thickness, bulge]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        map={wovenTex}
        roughness={roughness}
        metalness={0.03}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/**
 * Container Bag 3D geometry:
 * - Wide rectangular cuboid body with closed top, bottom, front, back, and left walls
 * - Entire right-side (+X) face acts as the opening (no conventional top opening or spouts)
 * - Covered by one full-height, full-depth sideways-opening fabric flap hinged along the rear-right edge
 */
export default function ContainerBagGeometry({
  dims,
}: {
  dims: BagDimensions;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, wovenTex, seamColor, roughness } =
    dims;

  const leftCorners: Array<[number, number]> = [
    [-halfW + 0.004, halfD - 0.004],
    [-halfW + 0.004, -halfD + 0.004],
    [halfW - 0.004, -halfD + 0.004],
  ];

  // Full right-side flap dimensions (covers entire right-side opening when closed)
  const flapGeo = useMemo(() => {
    const geo = new THREE.BoxGeometry(wallT, h - 0.01, d - 0.01, 1, 12, 16);
    // Shift so rear vertical hinge edge sits at z = 0 and free front edge extends to z = +(d - 0.01)
    geo.translate(0, 0, (d - 0.01) / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      const y = pos.getY(i);
      const v = d > 0 ? z / d : 0; // 0 (hinge) .. 1 (free edge)
      const ny = h > 0 ? y / (h / 2) : 0;
      const ripple = 0.01 * Math.sin(ny * Math.PI * 2) * v;
      pos.setX(i, pos.getX(i) + ripple);
    }
    geo.computeVertexNormals();
    return geo;
  }, [wallT, h, d]);

  return (
    <group>
      {/* Front (+Z) */}
      <group position={[0, 0, halfD - wallT / 2]}>
        <ContainerFabricPanel
          width={w}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.016}
        />
      </group>

      {/* Back (-Z) */}
      <group position={[0, 0, -halfD + wallT / 2]} rotation={[0, Math.PI, 0]}>
        <ContainerFabricPanel
          width={w}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.016}
        />
      </group>

      {/* Left (-X) */}
      <group position={[-halfW + wallT / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <ContainerFabricPanel
          width={d - wallT * 2}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.014}
        />
      </group>

      {/* Closed Top (+Y) */}
      <group position={[0, topY - wallT / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ContainerFabricPanel
          width={w - wallT}
          height={d - wallT}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.012}
        />
      </group>

      {/* Closed Bottom (-Y) */}
      <group position={[0, botY + wallT / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ContainerFabricPanel
          width={w - wallT}
          height={d - wallT}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.006}
        />
      </group>

      {/* Dark interior cavity visible through the open right-side (+X) face */}
      <mesh>
        <boxGeometry args={[w - wallT * 2.4, h - wallT * 2.4, d - wallT * 2.4]} />
        <meshStandardMaterial color="#0D1114" roughness={0.95} side={THREE.BackSide} />
      </mesh>

      {/* Full right-side (+X) fabric flap attached along rear-right vertical edge (-Z), opening sideways */}
      <group position={[halfW - wallT / 2, 0, -halfD + 0.005]}>
        {/* Stitched vertical hinge seam */}
        <mesh position={[0.004, 0, 0]}>
          <boxGeometry args={[0.016, h, 0.018]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
        {/* Sideways-opened (~28 deg) full-size fabric flap */}
        <group rotation={[0, 0.48, 0]}>
          <mesh geometry={flapGeo} castShadow receiveShadow>
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Stitched perimeter seam along free front edge of flap */}
          <mesh position={[0, 0, d - 0.016]}>
            <boxGeometry args={[0.018, h - 0.012, 0.014]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
        </group>
      </group>

      {/* Reinforced vertical corner seams */}
      {leftCorners.map(([cx, cz], idx) => (
        <mesh key={`c-vseam-${idx}`} position={[cx, 0, cz]}>
          <cylinderGeometry args={[0.014, 0.014, h, 10]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}
