"use client";

import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { FibcConfiguration } from "./fibcConfig";
import {
  createWovenTexture,
  drawWovenCanvas,
  type BagDimensions,
} from "./model/textures";
import BagBodyGeometry from "./model/BagBodyGeometry";
import PlatenBagGeometry from "./model/PlatenBagGeometry";
import ContainerBagGeometry from "./model/ContainerBagGeometry";
import LiftingGeometry from "./model/LiftingGeometry";
import TopGeometry from "./model/TopGeometry";
import BottomGeometry from "./model/BottomGeometry";
import PrintingDecal from "./model/PrintingDecal";
import DimensionIndicator from "./model/DimensionIndicator";

export default function FibcBagModel({
  config,
  showDimensions = false,
}: {
  config: FibcConfiguration;
  showDimensions?: boolean;
}) {
  const {
    construction,
    containerSpouts,
    lifting,
    filling,
    discharge,
    specialFeature,
    specs,
  } = config;

  const isContainer = specialFeature === "Container Bag";
  const isPlaten = specialFeature === "Platen Bags";
  const isCircular = !isContainer && !isPlaten && construction === "Circular Bag";

  const rawL = Math.max(50, Math.min(160, Number(specs.lengthCm) || 90));
  const rawW = Math.max(50, Math.min(160, Number(specs.widthCm) || 90));
  const rawH = Math.max(60, Math.min(200, Number(specs.heightCm) || 110));

  // Platen Bags & Container Bags use wide, low-profile rectangular proportions
  const w = isPlaten
    ? (rawW / 90) * 1.56
    : isContainer
    ? (rawW / 90) * 1.62
    : (rawW / 90) * 1.1;
  const d = isPlaten
    ? (rawL / 90) * 1.16
    : isContainer
    ? (rawL / 90) * 1.06
    : (rawL / 90) * 1.1;
  const h = isPlaten
    ? (rawH / 110) * 0.84
    : isContainer
    ? (rawH / 110) * 0.88
    : (rawH / 110) * 1.35;

  const baseHex =
    specs.fabricColour === "Blue"
      ? "#24729E"
      : specs.fabricColour === "Black"
      ? "#1A1F24"
      : specs.fabricColour === "Custom"
      ? specs.customColourHex || "#DCE4EA"
      : "#F3F6F8";

  const isLaminated = specs.lamination === "Laminated";
  const roughness = isLaminated ? 0.42 : 0.78;

  // Persistent CanvasTexture updated in-place to prevent StrictMode disposal / stale GPU texture bugs
  const wovenTex = useMemo(
    () => createWovenTexture(baseHex, specialFeature),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const canvas = wovenTex.image as HTMLCanvasElement | undefined;
    if (canvas) {
      drawWovenCanvas(canvas, baseHex, specialFeature);
      wovenTex.needsUpdate = true;
    }
  }, [wovenTex, baseHex, specialFeature]);

  // Centralized fabric materials shared deterministically across all normal bag panels
  const { fabricMaterial, fabricDoubleMaterial } = useMemo(() => {
    const front = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      map: wovenTex,
      roughness,
      metalness: 0.02,
      side: THREE.FrontSide,
    });
    const dbl = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      map: wovenTex,
      roughness,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    return { fabricMaterial: front, fabricDoubleMaterial: dbl };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wovenTex]);

  useEffect(() => {
    fabricMaterial.roughness = roughness;
    fabricMaterial.needsUpdate = true;
    fabricDoubleMaterial.roughness = roughness;
    fabricDoubleMaterial.needsUpdate = true;
  }, [fabricMaterial, fabricDoubleMaterial, roughness]);

  const seamColor =
    specs.fabricColour === "Blue"
      ? "#E2EEF4"
      : specs.fabricColour === "Black"
      ? "#3D4C56"
      : "#005B7F";
  const strapColor =
    specs.fabricColour === "Blue"
      ? "#0E3C56"
      : specs.fabricColour === "Black"
      ? "#0B3B59"
      : "#005B7F";

  const dims: BagDimensions = {
    w,
    d,
    h,
    halfW: w / 2,
    halfD: d / 2,
    topY: h / 2,
    botY: -h / 2,
    wallT: 0.02,
    isCircular,
    isContainer,
    wovenTex,
    fabricMaterial,
    fabricDoubleMaterial,
    seamColor,
    strapColor,
    roughness,
  };

  const hasClosedTopDeck =
    filling === "Filling Spout" ||
    filling === "Filling Spout with Conical Top";
  const hasClosedBottomDeck =
    discharge === "Flat Bottom" ||
    discharge === "Discharge Spout" ||
    discharge === "Discharge Spout with Flap Bottom" ||
    discharge === "Discharge Spout with Conical Bottom";

  const linerVisible = specs.innerLiner === "Required";
  const logoZOffset = isCircular ? dims.halfW * 0.985 : dims.halfD + 0.008;

  return (
    <group position={[0, 0.05, 0]}>
      {isPlaten ? (
        <PlatenBagGeometry
          dims={dims}
          hasClosedTopDeck={true}
          hasClosedBottomDeck={true}
        />
      ) : isContainer ? (
        <>
          <ContainerBagGeometry dims={dims} />
          <LiftingGeometry lifting={lifting} dims={dims} />
        </>
      ) : (
        <>
          <BagBodyGeometry
            construction={construction}
            containerSpouts={containerSpouts}
            dims={dims}
            hasClosedTopDeck={hasClosedTopDeck}
            hasClosedBottomDeck={hasClosedBottomDeck}
          />

          <LiftingGeometry lifting={lifting} dims={dims} />

          <TopGeometry filling={filling} dims={dims} />

          <BottomGeometry discharge={discharge} dims={dims} />
        </>
      )}

      {/* Special Features overlays */}
      {linerVisible && (
        <mesh position={[0, dims.topY + 0.06, 0]}>
          <cylinderGeometry args={[0.19, 0.21, 0.16, 24, 1, true]} />
          <meshStandardMaterial
            color="#DCEFF8"
            transparent
            opacity={0.62}
            roughness={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {specialFeature === "Conductive Bags" && (
        /* Grounding / earthing tab sewn flush onto the lower-right bag wall */
        <mesh
          position={
            isCircular
              ? [
                  dims.halfW * 0.985 * Math.cos(Math.PI / 4),
                  dims.botY + 0.12,
                  dims.halfW * 0.985 * Math.sin(Math.PI / 4),
                ]
              : [dims.halfW + 0.004, dims.botY + 0.12, dims.halfD * 0.7]
          }
          rotation={isCircular ? [0, -Math.PI / 4, 0] : [0, 0, 0]}
        >
          <boxGeometry args={[0.01, 0.045, 0.028]} />
          <meshStandardMaterial color="#172B35" roughness={0.5} />
        </mesh>
      )}

      <PrintingDecal
        printing={specs.printing}
        width={w}
        zOffset={logoZOffset}
      />

      {showDimensions && <DimensionIndicator dims={dims} specs={specs} />}
    </group>
  );
}
