"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { LiftingOption } from "../fibcConfig";
import { LoopArc, type BagDimensions } from "./textures";

/**
 * Generates a continuous, flat rectangular-section textile webbing strap
 * along a 3D Catmull-Rom curve with smoothly interpolated wall normals
 * so both descending legs lie flush on adjacent exterior walls and form
 * a tall, rounded inverted-U arch over the corner.
 */
function FlatCrossCornerStrap({
  points,
  sx,
  sz,
  strapWidth = 0.052,
  strapThickness = 0.012,
  color = "#0B3B59",
}: {
  points: [number, number, number][];
  sx: number;
  sz: number;
  strapWidth?: number;
  strapThickness?: number;
  color?: string;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
      false,
      "catmullrom",
      0.5
    );

    const segments = 52;
    const hw = strapWidth / 2;
    const ht = strapThickness / 2;

    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const nStart = new THREE.Vector3(sx, 0, 0).normalize();
    const nMid = new THREE.Vector3(sx * 0.707, 0.35, sz * 0.707).normalize();
    const nEnd = new THREE.Vector3(0, 0, sz).normalize();

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const pos = curve.getPoint(t);
      const tangent = curve.getTangent(t).normalize();

      // Smoothly blend outward normal from X-wall -> corner arch -> Z-wall
      const hint = new THREE.Vector3();
      if (t < 0.5) {
        hint.lerpVectors(nStart, nMid, t * 2);
      } else {
        hint.lerpVectors(nMid, nEnd, (t - 0.5) * 2);
      }
      hint.normalize();

      const binormal = new THREE.Vector3().crossVectors(tangent, hint).normalize();
      const normal = new THREE.Vector3().crossVectors(binormal, tangent).normalize();

      // 4 corners of the rectangular strap cross-section:
      // 0: -hw, +ht | 1: +hw, +ht | 2: +hw, -ht | 3: -hw, -ht
      const corners: [number, number][] = [
        [-hw, ht],
        [hw, ht],
        [hw, -ht],
        [-hw, -ht],
      ];

      for (let c = 0; c < 4; c++) {
        const [bw, nt] = corners[c];
        const v = pos
          .clone()
          .addScaledVector(binormal, bw)
          .addScaledVector(normal, nt);
        positions.push(v.x, v.y, v.z);
        normals.push(normal.x, normal.y, normal.z);
        uvs.push(c / 3, t * 6);
      }
    }

    for (let i = 0; i < segments; i++) {
      const a = i * 4;
      const b = (i + 1) * 4;
      for (let s = 0; s < 4; s++) {
        const sNext = (s + 1) % 4;
        indices.push(a + s, b + s, b + sNext);
        indices.push(a + s, b + sNext, a + sNext);
      }
    }

    // End caps
    indices.push(0, 2, 1, 0, 3, 2);
    const last = segments * 4;
    indices.push(last, last + 1, last + 2, last, last + 2, last + 3);

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }, [points, sx, sz, strapWidth, strapThickness]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.68} metalness={0.04} />
    </mesh>
  );
}

export default function LiftingGeometry({
  lifting,
  dims,
}: {
  lifting: LiftingOption | null;
  dims: BagDimensions;
}) {
  if (!lifting) return null;

  const { w, d, h, halfW, halfD, topY, botY, isCircular, fabricDoubleMaterial, strapColor } =
    dims;

  const strapThick = 0.012;
  const wallOffset = strapThick / 2 + 0.001;
  const minDim = Math.min(w, d, h);
  const cclSpan = Math.min(halfW, halfD) * 0.34;
  const cclDrop = Math.min(0.32, h * 0.25);
  const cclArchH = Math.max(0.16, Math.min(0.32, minDim * 0.25));

  return (
    <group>
      {lifting === "Corner Loops" &&
        /* Upper-corner loops with supporting webbing extending down exterior corner seams + stitched patches */
        [
          { sx: 1, sz: 1 },
          { sx: -1, sz: 1 },
          { sx: 1, sz: -1 },
          { sx: -1, sz: -1 },
        ].map(({ sx, sz }, i) => {
          const anchorX = sx * (halfW - 0.015);
          const anchorZ = sz * (halfD + 0.004);
          const attachY = topY - h * 0.26;
          return (
            <group key={`cl-${i}`}>
              <LoopArc
                color={strapColor}
                points={[
                  [anchorX, attachY, anchorZ],
                  [anchorX - sx * 0.02, topY + 0.02, anchorZ],
                  [anchorX - sx * 0.03, topY + 0.24, anchorZ - sz * 0.02],
                  [anchorX - sx * 0.06, topY + 0.32, anchorZ - sz * 0.06],
                  [anchorX - sx * 0.09, topY + 0.24, anchorZ - sz * 0.09],
                  [anchorX - sx * 0.04, topY + 0.02, anchorZ - sz * 0.02],
                  [anchorX, attachY, anchorZ],
                ]}
              />
              <mesh position={[anchorX, topY - h * 0.13, anchorZ]}>
                <boxGeometry args={[0.045, h * 0.26, 0.012]} />
                <meshStandardMaterial color={strapColor} roughness={0.65} />
              </mesh>
              <mesh position={[anchorX, attachY, anchorZ + sz * 0.005]}>
                <boxGeometry args={[0.054, 0.032, 0.008]} />
                <meshStandardMaterial color="#172B35" roughness={0.7} />
              </mesh>
            </group>
          );
        })}

      {lifting === "Cross Corner Loops" &&
        /* Four tall, continuous, flat navy webbing loops positioned directly at each upper corner.
           On Circular Bags, legs & arches follow the actual cylindrical rim radius (rTop = halfW * 0.96). */
        (isCircular
          ? [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map(
              (baseAng, i) => {
                const rTop = halfW * 0.96 + wallOffset;
                const rDrop = halfW * 0.968 + wallOffset;
                const dAng = 0.22;
                const a1 = baseAng - dAng;
                const a2 = baseAng + dAng;
                const sx = Math.cos(baseAng) >= 0 ? 1 : -1;
                const sz = Math.sin(baseAng) >= 0 ? 1 : -1;

                return (
                  <group key={`ccl-circ-${i}`}>
                    <FlatCrossCornerStrap
                      sx={sx}
                      sz={sz}
                      strapWidth={Math.min(0.052, w * 0.046)}
                      strapThickness={strapThick}
                      color="#0B3B59"
                      points={[
                        [rDrop * Math.cos(a1), topY - cclDrop, rDrop * Math.sin(a1)],
                        [rTop * Math.cos(a1), topY - cclDrop * 0.45, rTop * Math.sin(a1)],
                        [rTop * Math.cos(a1 * 0.99), topY, rTop * Math.sin(a1 * 0.99)],
                        [
                          rTop * 0.94 * Math.cos(baseAng - dAng * 0.4),
                          topY + cclArchH * 0.62,
                          rTop * 0.94 * Math.sin(baseAng - dAng * 0.4),
                        ],
                        [
                          rTop * 0.9 * Math.cos(baseAng),
                          topY + cclArchH,
                          rTop * 0.9 * Math.sin(baseAng),
                        ],
                        [
                          rTop * 0.94 * Math.cos(baseAng + dAng * 0.4),
                          topY + cclArchH * 0.62,
                          rTop * 0.94 * Math.sin(baseAng + dAng * 0.4),
                        ],
                        [rTop * Math.cos(a2 * 0.99), topY, rTop * Math.sin(a2 * 0.99)],
                        [rTop * Math.cos(a2), topY - cclDrop * 0.45, rTop * Math.sin(a2)],
                        [rDrop * Math.cos(a2), topY - cclDrop, rDrop * Math.sin(a2)],
                      ]}
                    />

                    {/* Stitched reinforcement patches flush on cylindrical surface */}
                    {[a1, a2].map((ang, k) => (
                      <mesh
                        key={`ccl-circ-st-${k}`}
                        position={[
                          (rTop + strapThick * 0.6) * Math.cos(ang),
                          topY - cclDrop * 0.55,
                          (rTop + strapThick * 0.6) * Math.sin(ang),
                        ]}
                        rotation={[0, -ang + Math.PI / 2, 0]}
                      >
                        <boxGeometry args={[0.032, cclDrop * 0.7, 0.004]} />
                        <meshStandardMaterial color="#DCE8EF" roughness={0.8} />
                      </mesh>
                    ))}
                  </group>
                );
              }
            )
          : [
              { sx: 1, sz: 1 },
              { sx: -1, sz: 1 },
              { sx: 1, sz: -1 },
              { sx: -1, sz: -1 },
            ].map(({ sx, sz }, i) => {
              const xWall = sx * (halfW + wallOffset);
              const zWall = sz * (halfD + wallOffset);
              const zLeg = sz * (halfD - cclSpan);
              const xLeg = sx * (halfW - cclSpan);

              return (
                <group key={`ccl-${i}`}>
                  <FlatCrossCornerStrap
                    sx={sx}
                    sz={sz}
                    strapWidth={Math.min(0.056, Math.min(w, d) * 0.052)}
                    strapThickness={strapThick}
                    color="#0B3B59"
                    points={[
                      [xWall, topY - cclDrop, zLeg],
                      [xWall, topY - cclDrop * 0.45, zLeg],
                      [xWall, topY, sz * (halfD - cclSpan * 0.82)],
                      [sx * (halfW * 0.94), topY + cclArchH * 0.62, sz * (halfD * 0.82)],
                      [sx * (halfW * 0.86), topY + cclArchH, sz * (halfD * 0.86)],
                      [sx * (halfW * 0.82), topY + cclArchH * 0.62, sz * (halfD * 0.94)],
                      [sx * (halfW - cclSpan * 0.82), topY, zWall],
                      [xLeg, topY - cclDrop * 0.45, zWall],
                      [xLeg, topY - cclDrop, zWall],
                    ]}
                  />

                  {/* Stitched attachment reinforcement on X-wall leg */}
                  <mesh
                    position={[
                      sx * (halfW + strapThick + 0.002),
                      topY - cclDrop * 0.55,
                      zLeg,
                    ]}
                  >
                    <boxGeometry args={[0.004, cclDrop * 0.72, 0.036]} />
                    <meshStandardMaterial color="#DCE8EF" roughness={0.8} />
                  </mesh>

                  {/* Stitched attachment reinforcement on Z-wall leg */}
                  <mesh
                    position={[
                      xLeg,
                      topY - cclDrop * 0.55,
                      sz * (halfD + strapThick + 0.002),
                    ]}
                  >
                    <boxGeometry args={[0.036, cclDrop * 0.72, 0.004]} />
                    <meshStandardMaterial color="#DCE8EF" roughness={0.8} />
                  </mesh>
                </group>
              );
            }))}

      {lifting === "Bottom Running Loop" && (
        /* Four continuous corner-to-base-to-corner lifting handles (1 continuous handle per corner) */
        <group>
          {[
            { sx: 1, sz: 1 },
            { sx: -1, sz: 1 },
            { sx: 1, sz: -1 },
            { sx: -1, sz: -1 },
          ].map(({ sx, sz }, i) => {
            const xWall = sx * (halfW + wallOffset);
            const zWall = sz * (halfD + wallOffset);
            const zLeg = sz * (halfD - cclSpan);
            const xLeg = sx * (halfW - cclSpan);

            return (
              <group key={`brl-corner-${i}`}>
                {/* Continuous corner handle: runs down X-wall, under base, up Z-wall, and arches smoothly over corner */}
                <FlatCrossCornerStrap
                  sx={sx}
                  sz={sz}
                  strapWidth={0.048}
                  strapThickness={strapThick}
                  color={strapColor}
                  points={[
                    [xWall, botY + 0.04, zLeg],
                    [xWall, topY * 0.4, zLeg],
                    [xWall, topY, sz * (halfD - cclSpan * 0.82)],
                    [sx * (halfW * 0.94), topY + cclArchH * 0.62, sz * (halfD * 0.82)],
                    [sx * (halfW * 0.86), topY + cclArchH, sz * (halfD * 0.86)],
                    [sx * (halfW * 0.82), topY + cclArchH * 0.62, sz * (halfD * 0.94)],
                    [sx * (halfW - cclSpan * 0.82), topY, zWall],
                    [xLeg, topY * 0.4, zWall],
                    [xLeg, botY + 0.04, zWall],
                  ]}
                />

                {/* Continuous bottom-running webbing connecting both vertical legs underneath the bag base */}
                <LoopArc
                  color={strapColor}
                  radius={0.02}
                  points={[
                    [xWall, botY + 0.05, zLeg],
                    [xWall, botY - 0.015, zLeg],
                    [sx * (halfW * 0.55), botY - 0.018, sz * (halfD * 0.55)],
                    [xLeg, botY - 0.015, zWall],
                    [xLeg, botY + 0.05, zWall],
                  ]}
                />
              </group>
            );
          })}
        </group>
      )}

      {lifting === "One Loop" && (
        /* Gathered fabric hood seamlessly attached to the full circular bag rim (halfW * 0.96) + central lifting loop */
        <group>
          <mesh position={[0, topY + 0.075, 0]} castShadow material={fabricDoubleMaterial}>
            <cylinderGeometry args={[halfW * 0.24, halfW * 0.96, 0.17, 36]} />
          </mesh>
          {/* Stitched gathering collar sleeve */}
          <mesh position={[0, topY + 0.15, 0]}>
            <cylinderGeometry args={[halfW * 0.26, halfW * 0.26, 0.045, 24]} />
            <meshStandardMaterial color={strapColor} roughness={0.68} />
          </mesh>
          <LoopArc
            color={strapColor}
            radius={Math.min(0.032, halfW * 0.065)}
            points={[
              [-halfW * 0.18, topY + 0.14, 0],
              [-halfW * 0.14, topY + 0.32, 0],
              [0, topY + 0.4, 0],
              [halfW * 0.14, topY + 0.32, 0],
              [halfW * 0.18, topY + 0.14, 0],
            ]}
          />
        </group>
      )}

      {lifting === "Two Loop" && (
        /* Restored Two Loop flat handles seated directly atop tapered conical fabric connectors */
        <group>
          {/* Tapered fabric transition collar connecting the circular rim (halfW * 0.96) to the two cones */}
          <mesh position={[0, topY + 0.04, 0]} castShadow material={fabricDoubleMaterial}>
            <cylinderGeometry args={[halfW * 0.72, halfW * 0.96, 0.09, 36]} />
          </mesh>

          {[-halfD * 0.34, halfD * 0.34].map((zPos, i) => {
            const coneH = Math.max(0.1, Math.min(0.16, h * 0.12));
            const rBase = Math.min(halfW * 0.44, halfD * 0.36);
            const rNeck = rBase * 0.56;
            const coneTopY = topY + 0.06 + coneH;

            return (
              <group key={`two-loop-${i}`}>
                {/* Tapered conical fabric connector from bag top to lifting handle */}
                <mesh
                  position={[0, topY + 0.06 + coneH / 2, zPos]}
                  castShadow
                  material={fabricDoubleMaterial}
                >
                  <cylinderGeometry args={[rNeck, rBase, coneH, 24]} />
                </mesh>

                {/* Original horizontal flat lifting handle seated directly on top of the cone */}
                <LoopArc
                  color={strapColor}
                  radius={Math.min(0.028, halfW * 0.055)}
                  points={[
                    [-rNeck * 0.95, coneTopY - 0.015, zPos],
                    [-rNeck * 0.55, coneTopY + 0.18, zPos],
                    [0, coneTopY + 0.25, zPos],
                    [rNeck * 0.55, coneTopY + 0.18, zPos],
                    [rNeck * 0.95, coneTopY - 0.015, zPos],
                  ]}
                />
              </group>
            );
          })}
        </group>
      )}

      {lifting === "Tunnel Loops (Sleeve Lift)" && (
        <group>
          {[-halfW - 0.055, halfW + 0.055].map((x, i) => (
            <group key={`tl-${i}`}>
              <mesh
                position={[x, topY - 0.09, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                castShadow
              >
                <cylinderGeometry args={[0.065, 0.065, d * 0.96, 16, 1, true]} />
                <meshStandardMaterial
                  color={strapColor}
                  side={THREE.DoubleSide}
                  roughness={0.7}
                />
              </mesh>
              <mesh
                position={[x, topY - 0.09, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.058, 0.058, d * 0.95, 16, 1, true]} />
                <meshStandardMaterial
                  color="#0D1114"
                  side={THREE.BackSide}
                  roughness={0.95}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
