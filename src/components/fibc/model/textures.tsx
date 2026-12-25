"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { FibcConfiguration } from "../fibcConfig";

export interface BagDimensions {
  w: number;
  d: number;
  h: number;
  halfW: number;
  halfD: number;
  topY: number;
  botY: number;
  wallT: number;
  isCircular: boolean;
  isContainer: boolean;
  wovenTex: THREE.CanvasTexture;
  fabricMaterial: THREE.MeshStandardMaterial;
  fabricDoubleMaterial: THREE.MeshStandardMaterial;
  seamColor: string;
  strapColor: string;
  roughness: number;
}

export function drawWovenCanvas(
  canvas: HTMLCanvasElement,
  baseHex: string,
  specialFeature: FibcConfiguration["specialFeature"]
) {
  const size = 256;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const step = 8;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const isEven = (x / step + y / step) % 2 === 0;
      ctx.fillStyle = isEven
        ? "rgba(255, 255, 255, 0.14)"
        : "rgba(15, 35, 50, 0.06)";
      ctx.fillRect(x, y, step - 1, step - 1);
    }
  }

  if (specialFeature === "Ventilated Bags") {
    for (let x = 16; x < size; x += 48) {
      ctx.fillStyle = "rgba(0, 91, 127, 0.2)";
      ctx.fillRect(x, 0, 12, size);
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      for (let y = 0; y < size; y += 6) {
        ctx.fillRect(x + 2, y, 8, 2);
      }
    }
  }

  if (specialFeature === "Conductive Bags") {
    ctx.strokeStyle = "rgba(25, 38, 48, 0.55)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < size; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
  }
}

export function createWovenTexture(
  baseHex: string,
  specialFeature: FibcConfiguration["specialFeature"]
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  drawWovenCanvas(canvas, baseHex, specialFeature);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function LoopArc({
  points,
  radius = 0.024,
  color = "#005B7F",
}: {
  points: [number, number, number][];
  radius?: number;
  color?: string;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
    );
    return new THREE.TubeGeometry(curve, 24, radius, 10, false);
  }, [points, radius]);

  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial color={color} roughness={0.65} metalness={0.05} />
    </mesh>
  );
}
