"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { BagConstruction } from "../fibcConfig";
import type { BagDimensions } from "./textures";

/**
 * Connected internal corner baffle panel with 3 circular flow-through ports,
 * extruded as one continuous flexible polypropylene fabric sheet spanning
 * diagonally between adjacent inner walls.
 */
function InternalCornerBaffle({
  panelW,
  panelH,
  wovenTex,
}: {
  panelW: number;
  panelH: number;
  wovenTex: THREE.CanvasTexture;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hw = panelW / 2;
    const hh = panelH / 2;
    shape.moveTo(-hw, -hh);
    shape.lineTo(hw, -hh);
    shape.lineTo(hw, hh);
    shape.lineTo(-hw, hh);
    shape.closePath();

    const holeR = Math.min(panelW * 0.22, panelH * 0.11);
    [-hh * 0.52, 0, hh * 0.52].forEach((cy) => {
      const hole = new THREE.Path();
      hole.absarc(0, cy, holeR, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    });

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.01,
      bevelEnabled: false,
      curveSegments: 16,
    });
    geom.center();
    return geom;
  }, [panelW, panelH]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        map={wovenTex}
        roughness={0.78}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function BagBodyGeometry({
  construction,
  containerSpouts,
  dims,
  hasClosedTopDeck,
  hasClosedBottomDeck,
}: {
  construction: BagConstruction | null;
  containerSpouts: 1 | 2;
  dims: BagDimensions;
  hasClosedTopDeck: boolean;
  hasClosedBottomDeck: boolean;
}) {
  const { w, d, h, halfW, halfD, topY, botY, wallT, isCircular, isContainer, wovenTex, seamColor, strapColor, roughness } =
    dims;

  const isUPanel = construction === "U-Panel Bag";
  const is4Panel = construction === "4-Panel Bag";
  const isBaffle = construction === "Baffle Bag";

  // Container Bag always has a closed top deck with 1 or 2 left-side spouts + closed bottom
  const renderClosedTop = hasClosedTopDeck || isContainer;
  const renderClosedBottom = hasClosedBottomDeck || isContainer;

  // Baffle corner span: straddles each corner so both edges embed cleanly into adjacent inner walls
  const innerHalfW = halfW - wallT;
  const innerHalfD = halfD - wallT;
  const anchorOffset = 0.46;
  const baffleSpan = Math.hypot(innerHalfW * anchorOffset, innerHalfD * anchorOffset) + 0.03;

  return (
    <group>
      {isCircular ? (
        /* CIRCULAR BAG: Seamless cylindrical woven body */
        <group>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[halfW * 0.96, halfW * 0.98, h, 36, 1, true]} />
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              metalness={0.03}
              side={THREE.FrontSide}
            />
          </mesh>
          <mesh>
            <cylinderGeometry args={[halfW * 0.94, halfW * 0.96, h - 0.004, 36, 1, true]} />
            <meshStandardMaterial color="#0D1114" roughness={0.95} side={THREE.BackSide} />
          </mesh>
        </group>
      ) : (
        /* 4-WALL HOLLOW BODY (Empty Cube, U-Panel, 4-Panel, Baffle, or Container Cuboid) */
        <group>
          {/* Front (+Z) */}
          <mesh position={[0, 0, halfD - wallT / 2]} castShadow>
            <boxGeometry args={[w, h, wallT]} />
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              metalness={0.03}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Back (-Z) */}
          <mesh position={[0, 0, -halfD + wallT / 2]} castShadow>
            <boxGeometry args={[w, h, wallT]} />
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              metalness={0.03}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Right (+X) */}
          <mesh position={[halfW - wallT / 2, 0, 0]} castShadow>
            <boxGeometry args={[wallT, h, d - wallT * 2]} />
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              metalness={0.03}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Left (-X) */}
          <mesh position={[-halfW + wallT / 2, 0, 0]} castShadow>
            <boxGeometry args={[wallT, h, d - wallT * 2]} />
            <meshStandardMaterial
              map={wovenTex}
              roughness={roughness}
              metalness={0.03}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Dark interior floor/opening indicator only when bottom is open (never on vertical walls) */}
          {!renderClosedBottom && (
            <mesh position={[0, botY + 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[w - wallT * 2.2, d - wallT * 2.2]} />
              <meshStandardMaterial color="#0D1114" roughness={0.95} side={THREE.DoubleSide} />
            </mesh>
          )}
        </group>
      )}

      {/* TOP DECK */}
      {renderClosedTop && (
        <mesh position={[0, topY - 0.01, 0]} castShadow receiveShadow>
          {isCircular ? (
            <cylinderGeometry args={[halfW * 0.96, halfW * 0.96, 0.02, 36]} />
          ) : (
            <boxGeometry args={[w - 0.008, 0.02, d - 0.008]} />
          )}
          <meshStandardMaterial map={wovenTex} roughness={roughness} />
        </mesh>
      )}

      {/* BOTTOM DECK */}
      {renderClosedBottom && (
        <mesh position={[0, botY + 0.01, 0]} castShadow receiveShadow>
          {isCircular ? (
            <cylinderGeometry args={[halfW * 0.98, halfW * 0.98, 0.02, 36]} />
          ) : (
            <boxGeometry args={[w - 0.008, 0.02, d - 0.008]} />
          )}
          <meshStandardMaterial map={wovenTex} roughness={roughness} />
        </mesh>
      )}

      {/* U-PANEL CONSTRUCTION: Continuous U-sheet (-X, bottom, +X) + 2 separate front/back panels */}
      {isUPanel && (
        <group>
          {/* Vertical joining seams on the 2 separate front/back panels */}
          {[
            [halfW - 0.01, 0, halfD + 0.002],
            [-halfW + 0.01, 0, halfD + 0.002],
            [halfW - 0.01, 0, -halfD - 0.002],
            [-halfW + 0.01, 0, -halfD - 0.002],
          ].map(([x, y, z], idx) => (
            <mesh key={`u-vseam-${idx}`} position={[x, y, z]}>
              <boxGeometry args={[0.014, h * 0.98, 0.008]} />
              <meshStandardMaterial color={seamColor} roughness={0.6} />
            </mesh>
          ))}
          {/* Bottom horizontal seams ONLY along front & back joining panels (sides are continuous U-fold) */}
          <mesh position={[0, botY + 0.014, halfD + 0.002]}>
            <boxGeometry args={[w * 0.98, 0.014, 0.008]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
          <mesh position={[0, botY + 0.014, -halfD - 0.002]}>
            <boxGeometry args={[w * 0.98, 0.014, 0.008]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* 4-PANEL CONSTRUCTION: 4 separate vertical panels + separate bottom panel */}
      {is4Panel && (
        <group>
          {[
            [halfW + 0.002, 0, halfD + 0.002],
            [-halfW - 0.002, 0, halfD + 0.002],
            [halfW + 0.002, 0, -halfD - 0.002],
            [-halfW - 0.002, 0, -halfD - 0.002],
          ].map(([x, y, z], idx) => (
            <mesh key={`4p-vseam-${idx}`} position={[x, y, z]}>
              <boxGeometry args={[0.016, h * 0.99, 0.016]} />
              <meshStandardMaterial color={seamColor} roughness={0.6} />
            </mesh>
          ))}
          {/* Perimeter bottom panel seam around all 4 sides */}
          <mesh position={[0, botY + 0.012, halfD + 0.003]}>
            <boxGeometry args={[w + 0.006, 0.014, 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
          <mesh position={[0, botY + 0.012, -halfD - 0.003]}>
            <boxGeometry args={[w + 0.006, 0.014, 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
          <mesh position={[halfW + 0.003, botY + 0.012, 0]}>
            <boxGeometry args={[0.006, 0.014, d + 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
          <mesh position={[-halfW - 0.003, botY + 0.012, 0]}>
            <boxGeometry args={[0.006, 0.014, d + 0.006]} />
            <meshStandardMaterial color={seamColor} roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* BAFFLE BAG: 4-sided exterior + 4 connected internal corner baffles (hidden from exterior) */}
      {isBaffle && (
        <group>
          {/* Clean exterior corner seams */}
          {[
            [halfW + 0.002, 0, halfD + 0.002],
            [-halfW - 0.002, 0, halfD + 0.002],
            [halfW + 0.002, 0, -halfD - 0.002],
            [-halfW - 0.002, 0, -halfD - 0.002],
          ].map(([x, y, z], idx) => (
            <mesh key={`baf-ext-${idx}`} position={[x, y, z]}>
              <boxGeometry args={[0.014, h * 0.98, 0.014]} />
              <meshStandardMaterial color={seamColor} roughness={0.6} />
            </mesh>
          ))}

          {/* 4 internal diagonal corner baffles rotated 90 degrees around their centers to bridge across all four internal corners */}
          {[
            {
              cx: innerHalfW * 0.77,
              cz: innerHalfD * 0.77,
              rotY: Math.PI / 4,
              w1: [innerHalfW - 0.004, innerHalfD * 0.54],
              w2: [innerHalfW * 0.54, innerHalfD - 0.004],
            },
            {
              cx: -innerHalfW * 0.77,
              cz: innerHalfD * 0.77,
              rotY: -Math.PI / 4,
              w1: [-innerHalfW + 0.004, innerHalfD * 0.54],
              w2: [-innerHalfW * 0.54, innerHalfD - 0.004],
            },
            {
              cx: innerHalfW * 0.77,
              cz: -innerHalfD * 0.77,
              rotY: -Math.PI / 4,
              w1: [innerHalfW - 0.004, -innerHalfD * 0.54],
              w2: [innerHalfW * 0.54, -innerHalfD + 0.004],
            },
            {
              cx: -innerHalfW * 0.77,
              cz: -innerHalfD * 0.77,
              rotY: Math.PI / 4,
              w1: [-innerHalfW + 0.004, -innerHalfD * 0.54],
              w2: [-innerHalfW * 0.54, -innerHalfD + 0.004],
            },
          ].map((b, idx) => (
            <group key={`int-baffle-${idx}`}>
              <group position={[b.cx, 0, b.cz]} rotation={[0, b.rotY, 0]}>
                <InternalCornerBaffle
                  panelW={baffleSpan}
                  panelH={h * 0.86}
                  wovenTex={wovenTex}
                />
              </group>
              {/* Stitched internal seam anchors connecting baffle edges to both inner walls */}
              <mesh position={[b.w1[0], 0, b.w1[1]]}>
                <boxGeometry args={[0.014, h * 0.86, 0.014]} />
                <meshStandardMaterial color={strapColor} roughness={0.6} />
              </mesh>
              <mesh position={[b.w2[0], 0, b.w2[1]]}>
                <boxGeometry args={[0.014, h * 0.86, 0.014]} />
                <meshStandardMaterial color={strapColor} roughness={0.6} />
              </mesh>
            </group>
          ))}
        </group>
      )}

    </group>
  );
}
