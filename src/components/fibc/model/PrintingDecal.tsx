"use client";

import React, { Suspense, useMemo } from "react";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import type { PrintingOption } from "../fibcConfig";
import type { BagDimensions } from "./textures";

const LOGO_ASPECT = 325 / 922;

/**
 * Curved cylindrical decal patch matching the exact radius & taper of Circular Bag
 * (rTop = halfW * 0.96, rBot = halfW * 0.98) so the logo wraps flush onto the cylinder.
 */
function CircularLogoPatch({
  dims,
  logoW,
  logoH,
  flip = false,
}: {
  dims: BagDimensions;
  logoW: number;
  logoH: number;
  flip?: boolean;
}) {
  const texture = useTexture("/images/logo/vihani-logo-header.png");
  texture.colorSpace = THREE.SRGBColorSpace;

  const geometry = useMemo(() => {
    const { h, halfW } = dims;
    const yCenter = 0;
    const yTop = yCenter + logoH / 2;
    const yBot = yCenter - logoH / 2;

    // Interpolate circular bag radius at yTop and yBot
    const tTop = 0.5 - yTop / h; // 0 at topY, 1 at botY
    const tBot = 0.5 - yBot / h;
    const rTop = halfW * (0.96 + 0.02 * tTop) + 0.0018;
    const rBot = halfW * (0.96 + 0.02 * tBot) + 0.0018;
    const rMid = (rTop + rBot) / 2;

    const thetaSpan = Math.min(Math.PI * 0.72, logoW / rMid);
    const thetaStart = -thetaSpan / 2;

    const segsU = 24;
    const segsV = 6;
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let iv = 0; iv <= segsV; iv++) {
      const v = iv / segsV; // 0 = bottom, 1 = top
      const y = yBot + v * logoH;
      const r = rBot + v * (rTop - rBot);

      for (let iu = 0; iu <= segsU; iu++) {
        const u = iu / segsU;
        const theta = thetaStart + u * thetaSpan;
        const x = r * Math.sin(theta);
        const z = r * Math.cos(theta);
        const nx = Math.sin(theta);
        const nz = Math.cos(theta);

        positions.push(x, y, z);
        normals.push(nx, 0, nz);
        uvs.push(u, v);
      }
    }

    const stride = segsU + 1;
    for (let iv = 0; iv < segsV; iv++) {
      for (let iu = 0; iu < segsU; iu++) {
        const a = iv * stride + iu;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, [dims, logoW, logoH]);

  return (
    <mesh geometry={geometry} rotation={[0, flip ? Math.PI : 0, 0]}>
      <meshStandardMaterial
        map={texture}
        transparent
        alphaTest={0.05}
        roughness={0.85}
        metalness={0}
        depthWrite={false}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
      />
    </mesh>
  );
}

/**
 * Flush flat/conforming decal patch for rectangular bags (U-Panel, 4-Panel, Baffle, Platen, Container).
 * Conforms to the slight fabric pillowing on Container Bag so it never floats or clips.
 */
function PlanarLogoPatch({
  dims,
  logoW,
  logoH,
  flip = false,
}: {
  dims: BagDimensions;
  logoW: number;
  logoH: number;
  flip?: boolean;
}) {
  const texture = useTexture("/images/logo/vihani-logo-header.png");
  texture.colorSpace = THREE.SRGBColorSpace;

  const geometry = useMemo(() => {
    const { w, h, halfD, isContainer } = dims;
    const geo = new THREE.PlaneGeometry(logoW, logoH, isContainer ? 12 : 1, isContainer ? 6 : 1);

    if (isContainer) {
      const pos = geo.attributes.position;
      const hw = w / 2;
      const hh = h / 2;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const nx = hw > 0 ? x / hw : 0;
        const ny = hh > 0 ? y / hh : 0;
        const edgeMask = Math.max(0, 1 - nx * nx) * Math.max(0, 1 - ny * ny);
        const bulge = 0.016 * edgeMask;
        pos.setZ(i, bulge);
      }
      geo.computeVertexNormals();
    }

    return geo;
  }, [dims, logoW, logoH]);

  const zSurface = dims.halfD + 0.0014;

  return (
    <mesh
      geometry={geometry}
      position={[0, 0, flip ? -zSurface : zSurface]}
      rotation={[0, flip ? Math.PI : 0, 0]}
    >
      <meshStandardMaterial
        map={texture}
        transparent
        alphaTest={0.05}
        roughness={0.85}
        metalness={0}
        depthWrite={false}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
      />
    </mesh>
  );
}

export default function PrintingDecal({
  printing,
  dims,
  isPlaten = false,
}: {
  printing: PrintingOption | null;
  dims: BagDimensions;
  isPlaten?: boolean;
}) {
  if (!printing || printing === "Unprinted") return null;

  // Scale proportionally within actual printable panel bounds while preserving exact 922:325 logo aspect ratio
  const maxByWidth = isPlaten ? dims.w * 0.42 : dims.isCircular ? dims.w * 0.56 : dims.w * 0.64;
  const maxByHeight = (dims.h * 0.52) / LOGO_ASPECT;
  const logoW = Math.min(0.76, maxByWidth, maxByHeight);
  const logoH = logoW * LOGO_ASPECT;

  const Patch = dims.isCircular ? CircularLogoPatch : PlanarLogoPatch;

  return (
    <Suspense fallback={null}>
      <Patch dims={dims} logoW={logoW} logoH={logoH} />
      {printing === "Two Side Logo" && (
        <Patch dims={dims} logoW={logoW} logoH={logoH} flip />
      )}
    </Suspense>
  );
}
