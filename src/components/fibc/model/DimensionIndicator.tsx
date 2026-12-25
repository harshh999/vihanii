"use client";

import React from "react";
import { Html, Line } from "@react-three/drei";
import type { BagDimensions } from "./textures";
import type { FibcConfiguration } from "../fibcConfig";

const DIM_COLOR = "#005B7F";
const EXT_COLOR = "#5A8A9E";

function DimensionLabel({
  position,
  label,
  valueCm,
}: {
  position: [number, number, number];
  label: string;
  valueCm: string;
}) {
  return (
    <Html
      position={position}
      center
      occlude={false}
      zIndexRange={[20, 0]}
      style={{ pointerEvents: "none" }}
    >
      <div className="pointer-events-none select-none whitespace-nowrap rounded-md border border-[#005B7F]/35 bg-white/95 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#005B7F] shadow-sm">
        <span className="text-[#263238]">{label}:</span> {valueCm} cm
      </div>
    </Html>
  );
}

/**
 * Engineering-style 3D dimension lines, extension lines, arrowheads, and
 * live measurement labels (HEIGHT, WIDTH, LENGTH in cm) for Stage 6.
 */
export default function DimensionIndicator({
  dims,
  specs,
}: {
  dims: BagDimensions;
  specs: FibcConfiguration["specs"];
}) {
  const { halfW, halfD, topY, botY, isCircular } = dims;

  // Use actual geometric outer boundaries of the selected bag
  const effHalfW = isCircular ? halfW * 0.98 : halfW;
  const effHalfD = isCircular ? halfW * 0.98 : halfD;

  const lengthCm = specs.lengthCm?.trim() || "90";
  const widthCm = specs.widthCm?.trim() || "90";
  const heightCm = specs.heightCm?.trim() || "110";

  const arrowH = 0.055;
  const arrowR = 0.02;

  // HEIGHT: Vertical along the left-front edge, clear of body & spouts
  const hX = -(effHalfW + 0.22);
  const hZ = effHalfD * 0.85;
  const hMidY = (topY + botY) / 2;

  // WIDTH: Horizontal below the front-facing bottom edge, clear of bottom spouts/flaps
  const wY = botY - 0.28;
  const wZ = effHalfD + 0.18;

  // LENGTH: Depth axis along the lower-right edge, clear of upper-right container spouts
  const lX = effHalfW + 0.24;
  const lY = botY - 0.06;

  return (
    <group>
      {/* ================= HEIGHT (Vertical) ================= */}
      <Line
        points={[
          [hX, botY + arrowH * 0.5, hZ],
          [hX, topY - arrowH * 0.5, hZ],
        ]}
        color={DIM_COLOR}
        lineWidth={1.6}
      />
      {/* Extension lines */}
      <Line
        points={[
          [-effHalfW - 0.04, topY, hZ],
          [hX - 0.05, topY, hZ],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      <Line
        points={[
          [-effHalfW - 0.04, botY, hZ],
          [hX - 0.05, botY, hZ],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      {/* Top & bottom arrowheads */}
      <mesh position={[hX, topY - arrowH / 2, hZ]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <mesh position={[hX, botY + arrowH / 2, hZ]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <DimensionLabel position={[hX + 0.04, hMidY, hZ]} label="HEIGHT" valueCm={heightCm} />

      {/* ================= WIDTH (Front Horizontal) ================= */}
      <Line
        points={[
          [-effHalfW + arrowH * 0.5, wY, wZ],
          [effHalfW - arrowH * 0.5, wY, wZ],
        ]}
        color={DIM_COLOR}
        lineWidth={1.6}
      />
      {/* Extension lines */}
      <Line
        points={[
          [-effHalfW, botY - 0.03, wZ],
          [-effHalfW, wY - 0.05, wZ],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      <Line
        points={[
          [effHalfW, botY - 0.03, wZ],
          [effHalfW, wY - 0.05, wZ],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      {/* Left & right arrowheads */}
      <mesh position={[-effHalfW + arrowH / 2, wY, wZ]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <mesh position={[effHalfW - arrowH / 2, wY, wZ]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <DimensionLabel position={[0, wY - 0.08, wZ]} label="WIDTH" valueCm={widthCm} />

      {/* ================= LENGTH (Side Depth) ================= */}
      <Line
        points={[
          [lX, lY, -effHalfD + arrowH * 0.5],
          [lX, lY, effHalfD - arrowH * 0.5],
        ]}
        color={DIM_COLOR}
        lineWidth={1.6}
      />
      {/* Extension lines */}
      <Line
        points={[
          [effHalfW + 0.04, lY, -effHalfD],
          [lX + 0.05, lY, -effHalfD],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      <Line
        points={[
          [effHalfW + 0.04, lY, effHalfD],
          [lX + 0.05, lY, effHalfD],
        ]}
        color={EXT_COLOR}
        lineWidth={1}
        dashed
        dashSize={0.04}
        gapSize={0.03}
      />
      {/* Front & rear arrowheads */}
      <mesh position={[lX, lY, effHalfD - arrowH / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <mesh position={[lX, lY, -effHalfD + arrowH / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[arrowR, arrowH, 12]} />
        <meshBasicMaterial color={DIM_COLOR} />
      </mesh>
      <DimensionLabel position={[lX + 0.06, lY, 0]} label="LENGTH" valueCm={lengthCm} />
    </group>
  );
}
