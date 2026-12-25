"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagDimensions } from "./textures";

/**
 * Subdivided flexible woven polypropylene panel for the Container Bag
 * with subtle fabric tension, gentle center pillowing, and soft textile creases.
 */
function ContainerFabricPanel({
  width,
  height,
  thickness,
  wovenTex,
  roughness,
  bulge = 0.016,
}: {
  width: number;
  height: number;
  thickness: number;
  wovenTex: THREE.CanvasTexture;
  roughness: number;
  bulge?: number;
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(width, height, thickness, 18, 12, 1);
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
        0.0028 * Math.sin(nx * Math.PI * 3.5 + ny * 1.4) * Math.cos(ny * Math.PI * 2.5);
      const offset = (bulge * edgeMask + crease * edgeMask) * (z >= 0 ? 1 : 0.3);
      pos.setZ(i, z + offset);
    }

    geo.computeVertexNormals();
    return geo;
  }, [width, height, thickness, bulge]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial map={wovenTex} roughness={roughness} metalness={0.03} />
    </mesh>
  );
}

/**
 * Flexible woven polypropylene filling spout sleeve integrated into the
 * upper-right (+X) surface of the Container Bag, with natural fabric folds,
 * reinforced stitched base collar, slight natural sag, and visible open end.
 */
function FlexibleUpperRightSpout({
  wovenTex,
  roughness,
  seamColor,
}: {
  wovenTex: THREE.CanvasTexture;
  roughness: number;
  seamColor: string;
}) {
  const { outerGeo, innerGeo, rimGeo, collarGeo } = useMemo(() => {
    const radialSegs = 32;
    const lenSegs = 12;
    const length = 0.22;

    const buildSleeve = (inset: number) => {
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let il = 0; il <= lenSegs; il++) {
        const v = il / lenSegs; // 0 = base at right wall (x=0), 1 = open outer end (x=length)
        const x = v * length;
        // Slight natural fabric droop toward the open end
        const yDroop = -0.024 * v * v;
        // Flared stitched base transitioning smoothly into the wall panel
        const baseFlare = 0.028 * Math.exp(-v * 6.5);
        const rY = 0.112 + baseFlare - v * 0.01 - inset;
        const rZ = 0.118 + baseFlare - v * 0.008 - inset;

        for (let ir = 0; ir <= radialSegs; ir++) {
          const u = ir / radialSegs;
          const theta = u * Math.PI * 2;
          // Natural fabric folds & creases near the base and along the sleeve
          const fold =
            (0.006 * Math.sin(theta * 5 + v * 3.0) +
              0.003 * Math.cos(theta * 3 - v * 4.2)) *
            (0.45 + 0.55 * Math.sin(v * Math.PI));

          const y = (rY + fold) * Math.sin(theta) + yDroop;
          const z = (rZ + fold) * Math.cos(theta);

          positions.push(x, y, z);
          uvs.push(u * 2, v);
        }
      }

      const stride = radialSegs + 1;
      for (let il = 0; il < lenSegs; il++) {
        for (let ir = 0; ir < radialSegs; ir++) {
          const a = il * stride + ir;
          const b = a + 1;
          const c = a + stride;
          const d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Stitched reinforced collar ring at base (x = 0.008)
    const collarPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const th = (i / 28) * Math.PI * 2;
      collarPts.push(new THREE.Vector3(0.008, 0.132 * Math.sin(th), 0.138 * Math.cos(th)));
    }
    const cGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(collarPts, true),
      32,
      0.011,
      8,
      true
    );

    // Soft hemmed rim at outer open end (x = length)
    const rimPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const th = (i / 28) * Math.PI * 2;
      rimPts.push(
        new THREE.Vector3(length, 0.102 * Math.sin(th) - 0.024, 0.11 * Math.cos(th))
      );
    }
    const rGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(rimPts, true),
      32,
      0.007,
      8,
      true
    );

    return {
      outerGeo: buildSleeve(0),
      innerGeo: buildSleeve(0.008),
      collarGeo: cGeo,
      rimGeo: rGeo,
    };
  }, []);

  return (
    <group>
      <mesh geometry={outerGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={wovenTex}
          side={THREE.DoubleSide}
          roughness={roughness}
        />
      </mesh>
      <mesh geometry={innerGeo}>
        <meshStandardMaterial
          color="#0D1114"
          side={THREE.BackSide}
          roughness={0.95}
        />
      </mesh>
      {/* Reinforced stitched base attachment */}
      <mesh geometry={collarGeo}>
        <meshStandardMaterial color={seamColor} roughness={0.65} />
      </mesh>
      {/* Hemmed open outer rim */}
      <mesh geometry={rimGeo}>
        <meshStandardMaterial map={wovenTex} roughness={roughness} />
      </mesh>
    </group>
  );
}

/**
 * Dedicated Container Bag 3D geometry:
 * - Wide, low-profile rectangular cuboid woven polypropylene body
 * - Slightly rounded reinforced corner seams and stitched panel junctions
 * - 1 or 2 flexible fabric filling spouts integrated into the upper-right (+X) surface
 */
export default function ContainerBagGeometry({
  containerSpouts,
  dims,
}: {
  containerSpouts: 1 | 2;
  dims: BagDimensions;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, wovenTex, seamColor, roughness } =
    dims;

  const corners: Array<[number, number]> = [
    [halfW - 0.004, halfD - 0.004],
    [-halfW + 0.004, halfD - 0.004],
    [halfW - 0.004, -halfD + 0.004],
    [-halfW + 0.004, -halfD + 0.004],
  ];

  // Position spouts on the upper area of the right-facing (+X) surface, close to top edge
  const spoutX = halfW - 0.005;
  const spoutY = topY - h * 0.27;
  const spoutZPositions =
    containerSpouts === 1 ? [0] : [-halfD * 0.36, halfD * 0.36];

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
          bulge={0.018}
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
          bulge={0.018}
        />
      </group>

      {/* Right (+X) */}
      <group position={[halfW - wallT / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ContainerFabricPanel
          width={d - wallT * 2}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.014}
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

      {/* Slightly rounded reinforced vertical corner seams */}
      {corners.map(([cx, cz], idx) => (
        <mesh key={`c-vseam-${idx}`} position={[cx, 0, cz]}>
          <cylinderGeometry args={[0.014, 0.014, h, 10]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
      ))}

      {/* Stitched top & bottom panel junctions */}
      {[topY - 0.01, botY + 0.01].map((yPos, idx) => (
        <group key={`c-hseam-${idx}`} position={[0, yPos, 0]}>
          <mesh position={[0, 0, halfD]}>
            <boxGeometry args={[w, 0.013, 0.008]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, 0, -halfD]}>
            <boxGeometry args={[w, 0.013, 0.008]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[halfW, 0, 0]}>
            <boxGeometry args={[0.008, 0.013, d]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[-halfW, 0, 0]}>
            <boxGeometry args={[0.008, 0.013, d]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* 1 or 2 flexible filling spouts integrated into the upper-right (+X) panel */}
      {spoutZPositions.map((zPos, idx) => (
        <group key={`c-upper-right-spout-${idx}`} position={[spoutX, spoutY, zPos]}>
          <FlexibleUpperRightSpout
            wovenTex={wovenTex}
            roughness={roughness}
            seamColor={seamColor}
          />
        </group>
      ))}
    </group>
  );
}
