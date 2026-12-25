"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagDimensions } from "./textures";

/**
 * Subdivided woven polypropylene wall panel with subtle natural fabric pillow/tension
 * so the Platen Bag looks like flexible textile rather than a rigid box.
 */
function SoftFabricPanel({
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
      // Zero deformation at stitched perimeter edges, gentle outward pillow in center
      const edgeMask = Math.max(0, 1 - nx * nx) * Math.max(0, 1 - ny * ny);
      const ripple = 0.002 * Math.sin(nx * Math.PI * 3) * Math.cos(ny * Math.PI * 2);
      const offset = (bulge * edgeMask + ripple * edgeMask) * (z >= 0 ? 1 : 0.35);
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
 * Continuous wide, flat structural webbing strap running vertically up one exterior wall,
 * curving smoothly above the top rim into a rounded lifting loop, and descending
 * vertically down the adjoining exterior wall.
 */
function PlatenVerticalWebbingLoop({
  halfW,
  halfD,
  botY,
  topY,
  sx,
  sz,
  strapWidth = 0.082,
  strapThickness = 0.013,
  color,
  seamColor,
}: {
  halfW: number;
  halfD: number;
  botY: number;
  topY: number;
  sx: 1 | -1;
  sz: 1 | -1;
  strapWidth?: number;
  strapThickness?: number;
  color: string;
  seamColor: string;
}) {
  const { strapGeo, stitchCoords } = useMemo(() => {
    const wallOffset = 0.009;
    const zFace = sz * (halfD + wallOffset);
    const xFace = sx * (halfW + wallOffset);

    // Strap positions along the wide front/back face and side face
    const xOnZFace = sx * (halfW * 0.64);
    const zOnXFace = sz * (halfD * 0.48);

    const startY = botY + 0.018;
    const archPeakY = topY + 0.23;

    // Continuous path: bottom of front/back wall -> up to rim -> smooth rounded arch -> down side wall to bottom
    const controlPts = [
      new THREE.Vector3(xOnZFace, startY, zFace),
      new THREE.Vector3(xOnZFace, (startY + topY) * 0.5, zFace),
      new THREE.Vector3(xOnZFace, topY - 0.02, zFace),
      new THREE.Vector3(
        sx * (halfW * 0.8),
        topY + 0.14,
        sz * (halfD * 0.86)
      ),
      new THREE.Vector3(
        sx * (halfW * 0.9),
        archPeakY,
        sz * (halfD * 0.68)
      ),
      new THREE.Vector3(
        xFace,
        topY + 0.13,
        sz * (halfD * 0.54)
      ),
      new THREE.Vector3(xFace, topY - 0.02, zOnXFace),
      new THREE.Vector3(xFace, (startY + topY) * 0.5, zOnXFace),
      new THREE.Vector3(xFace, startY, zOnXFace),
    ];

    const curve = new THREE.CatmullRomCurve3(controlPts, false, "catmullrom", 0.4);
    const segs = 64;
    const halfWid = strapWidth / 2;
    const halfThk = strapThickness / 2;

    const zWallNorm = new THREE.Vector3(0, 0, sz);
    const xWallNorm = new THREE.Vector3(sx, 0, 0);
    const cornerNorm = new THREE.Vector3(sx * 0.7071, 0.35, sz * 0.7071).normalize();

    const positions: number[] = [];
    const normals: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();

      // Smoothly transition outward normal: ±Z wall -> corner arch -> ±X wall
      const outward = new THREE.Vector3();
      if (t < 0.28) {
        outward.copy(zWallNorm);
      } else if (t < 0.5) {
        const k = (t - 0.28) / 0.22;
        const s = k * k * (3 - 2 * k);
        outward.lerpVectors(zWallNorm, cornerNorm, s).normalize();
      } else if (t < 0.72) {
        const k = (t - 0.5) / 0.22;
        const s = k * k * (3 - 2 * k);
        outward.lerpVectors(cornerNorm, xWallNorm, s).normalize();
      } else {
        outward.copy(xWallNorm);
      }

      const side = new THREE.Vector3().crossVectors(tangent, outward).normalize();
      const binorm = new THREE.Vector3().crossVectors(side, tangent).normalize();

      const c0 = p.clone().addScaledVector(side, -halfWid).addScaledVector(binorm, halfThk);
      const c1 = p.clone().addScaledVector(side, halfWid).addScaledVector(binorm, halfThk);
      const c2 = p.clone().addScaledVector(side, halfWid).addScaledVector(binorm, -halfThk);
      const c3 = p.clone().addScaledVector(side, -halfWid).addScaledVector(binorm, -halfThk);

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

    // End caps
    indices.push(0, 1, 2, 0, 2, 3);
    const last = segs * 4;
    indices.push(last, last + 2, last + 1, last, last + 3, last + 2);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    return {
      strapGeo: geo,
      stitchCoords: {
        xOnZFace,
        zFace: sz * (halfD + wallOffset + 0.006),
        xFace: sx * (halfW + wallOffset + 0.006),
        zOnXFace,
        topStitchY: topY - 0.06,
        midStitchY: (botY + topY) * 0.5,
      },
    };
  }, [halfW, halfD, botY, topY, sx, sz, strapWidth, strapThickness]);

  return (
    <group>
      <mesh geometry={strapGeo} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
      </mesh>
      {/* Bar-tack stitching reinforcements on front/back wall */}
      {[stitchCoords.topStitchY, stitchCoords.midStitchY].map((sy, idx) => (
        <mesh key={`sz-${idx}`} position={[stitchCoords.xOnZFace, sy, stitchCoords.zFace]}>
          <boxGeometry args={[strapWidth * 0.78, 0.014, 0.005]} />
          <meshStandardMaterial color={seamColor} roughness={0.6} />
        </mesh>
      ))}
      {/* Bar-tack stitching reinforcements on side wall */}
      {[stitchCoords.topStitchY, stitchCoords.midStitchY].map((sy, idx) => (
        <mesh key={`sx-${idx}`} position={[stitchCoords.xFace, sy, stitchCoords.zOnXFace]}>
          <boxGeometry args={[0.005, 0.014, strapWidth * 0.78]} />
          <meshStandardMaterial color={seamColor} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Dedicated wide rectangular Platen Bag construction with:
 * - Horizontally elongated, low-profile rectangular body
 * - Subdivided flexible woven polypropylene panels with reinforced corner & panel seams
 * - 4 wide vertical structural webbing straps integrated into the walls and extending into lifting loops
 */
export default function PlatenBagGeometry({
  dims,
  hasClosedTopDeck,
  hasClosedBottomDeck,
}: {
  dims: BagDimensions;
  hasClosedTopDeck: boolean;
  hasClosedBottomDeck: boolean;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, wovenTex, seamColor, strapColor, roughness } =
    dims;

  const corners: Array<{ sx: 1 | -1; sz: 1 | -1 }> = [
    { sx: 1, sz: 1 },
    { sx: -1, sz: 1 },
    { sx: 1, sz: -1 },
    { sx: -1, sz: -1 },
  ];

  return (
    <group>
      {/* Front (+Z) soft woven panel */}
      <group position={[0, 0, halfD - wallT / 2]}>
        <SoftFabricPanel
          width={w}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.018}
        />
      </group>

      {/* Back (-Z) soft woven panel */}
      <group position={[0, 0, -halfD + wallT / 2]} rotation={[0, Math.PI, 0]}>
        <SoftFabricPanel
          width={w}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.018}
        />
      </group>

      {/* Right (+X) soft woven panel */}
      <group position={[halfW - wallT / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <SoftFabricPanel
          width={d - wallT * 2}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.014}
        />
      </group>

      {/* Left (-X) soft woven panel */}
      <group position={[-halfW + wallT / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <SoftFabricPanel
          width={d - wallT * 2}
          height={h}
          thickness={wallT}
          wovenTex={wovenTex}
          roughness={roughness}
          bulge={0.014}
        />
      </group>

      {/* Dark interior cavity when top/bottom is open */}
      <mesh>
        <boxGeometry args={[w - wallT * 2.1, h - 0.004, d - wallT * 2.1]} />
        <meshStandardMaterial color="#0D1114" roughness={0.95} side={THREE.BackSide} />
      </mesh>

      {/* Closed top deck when top filling option is selected */}
      {hasClosedTopDeck && (
        <mesh position={[0, topY - 0.01, 0]} castShadow receiveShadow>
          <boxGeometry args={[w - wallT, 0.02, d - wallT]} />
          <meshStandardMaterial map={wovenTex} roughness={roughness} />
        </mesh>
      )}

      {/* Closed bottom deck when bottom discharge option is selected */}
      {hasClosedBottomDeck && (
        <mesh position={[0, botY + 0.01, 0]} receiveShadow>
          <boxGeometry args={[w - wallT, 0.02, d - wallT]} />
          <meshStandardMaterial map={wovenTex} roughness={roughness} />
        </mesh>
      )}

      {/* Reinforced vertical corner seam bindings */}
      {corners.map(({ sx, sz }, idx) => (
        <mesh
          key={`platen-corner-seam-${idx}`}
          position={[sx * (halfW - 0.004), 0, sz * (halfD - 0.004)]}
        >
          <boxGeometry args={[0.018, h, 0.018]} />
          <meshStandardMaterial color={seamColor} roughness={0.65} />
        </mesh>
      ))}

      {/* Reinforced top & bottom perimeter hem stitching */}
      {[topY - 0.014, botY + 0.014].map((yPos, idx) => (
        <group key={`platen-hem-${idx}`} position={[0, yPos, 0]}>
          <mesh position={[0, 0, halfD]}>
            <boxGeometry args={[w, 0.012, 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, 0, -halfD]}>
            <boxGeometry args={[w, 0.012, 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[halfW, 0, 0]}>
            <boxGeometry args={[0.006, 0.012, d]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
          <mesh position={[-halfW, 0, 0]}>
            <boxGeometry args={[0.006, 0.012, d]} />
            <meshStandardMaterial color={seamColor} roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* 4 wide, flat vertical structural webbing straps & continuous lifting loops */}
      {corners.map(({ sx, sz }, idx) => (
        <PlatenVerticalWebbingLoop
          key={`platen-strap-${idx}`}
          halfW={halfW}
          halfD={halfD}
          botY={botY}
          topY={topY}
          sx={sx}
          sz={sz}
          color={strapColor}
          seamColor="#DCE8EF"
        />
      ))}
    </group>
  );
}
