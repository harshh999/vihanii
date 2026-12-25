"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { DischargeOption } from "../fibcConfig";
import type { BagDimensions } from "./textures";

/**
 * Square open-bottom duffle skirt structure matching Duffle Top construction:
 * - Starts flush at the bottom edge of the main bag body (botY)
 * - Four fabric walls taper symmetrically inward to a narrower square opening
 * - Extends vertically downward with natural folds and a horizontal drawstring tie cord
 */
function DuffleSkirtBottom({
  w,
  d,
  halfW,
  halfD,
  isCircular,
  wovenTex,
  strapColor,
  roughness,
}: {
  w: number;
  d: number;
  halfW: number;
  halfD: number;
  isCircular: boolean;
  wovenTex: THREE.CanvasTexture;
  strapColor: string;
  roughness: number;
}) {
  const skirtH = 0.28;
  const neckRatio = 0.66;

  const skirtGeo = useMemo(() => {
    if (isCircular) return null;

    const segsPerSide = 12;
    const perimSegs = segsPerSide * 4;
    const hSegs = 10;

    const unitPerim: Array<[number, number]> = [];
    for (let i = 0; i < segsPerSide; i++) {
      unitPerim.push([-1 + (2 * i) / segsPerSide, 1]);
    }
    for (let i = 0; i < segsPerSide; i++) {
      unitPerim.push([1, 1 - (2 * i) / segsPerSide]);
    }
    for (let i = 0; i < segsPerSide; i++) {
      unitPerim.push([1 - (2 * i) / segsPerSide, -1]);
    }
    for (let i = 0; i < segsPerSide; i++) {
      unitPerim.push([-1, -1 + (2 * i) / segsPerSide]);
    }

    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let iy = 0; iy <= hSegs; iy++) {
      const ny = iy / hSegs; // 0 at bag bottom rim -> 1 at skirt bottom opening
      const y = -ny * skirtH;

      let taper: number;
      if (ny < 0.55) {
        const k = ny / 0.55;
        const smooth = k * k * (3 - 2 * k);
        taper = 0.96 + (neckRatio - 0.96) * smooth;
      } else {
        taper = neckRatio;
      }

      for (let ip = 0; ip <= perimSegs; ip++) {
        const idx = ip % perimSegs;
        const [ux, uz] = unitPerim[idx];
        const u = ip / perimSegs;

        const fold =
          0.006 * Math.sin(u * Math.PI * 16) * Math.sin(ny * Math.PI);
        const x = ux * (halfW * taper + fold);
        const z = uz * (halfD * taper + fold);

        positions.push(x, y, z);
        uvs.push(u * 4, ny);
      }
    }

    const stride = perimSegs + 1;
    for (let iy = 0; iy < hSegs; iy++) {
      for (let ip = 0; ip < perimSegs; ip++) {
        const a = iy * stride + ip;
        const b = a + 1;
        const c = a + stride;
        const dIdx = c + 1;
        indices.push(a, c, b, b, c, dIdx);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [halfW, halfD, isCircular, skirtH, neckRatio]);

  if (isCircular) {
    return (
      <group>
        <mesh position={[0, -skirtH / 2, 0]} castShadow>
          <cylinderGeometry
            args={[halfW * 0.95, halfW * 0.66, skirtH, 32, 1, true]}
          />
          <meshStandardMaterial
            map={wovenTex}
            side={THREE.DoubleSide}
            roughness={roughness}
          />
        </mesh>
        <mesh position={[0, -skirtH * 0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[halfW * 0.67, 0.008, 8, 32]} />
          <meshStandardMaterial color={strapColor} roughness={0.65} />
        </mesh>
      </group>
    );
  }

  const drawY = -skirtH * 0.68;
  const neckHalfW = halfW * neckRatio;
  const neckHalfD = halfD * neckRatio;
  const neckW = w * neckRatio;
  const neckD = d * neckRatio;

  return (
    <group>
      {skirtGeo && (
        <mesh geometry={skirtGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={wovenTex}
            side={THREE.DoubleSide}
            roughness={roughness}
          />
        </mesh>
      )}

      {/* Horizontal drawstring-style tie cord around the narrower square bottom skirt */}
      <mesh position={[0, drawY, neckHalfD + 0.005]}>
        <boxGeometry args={[neckW + 0.012, 0.011, 0.01]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, drawY, -neckHalfD - 0.005]}>
        <boxGeometry args={[neckW + 0.012, 0.011, 0.01]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[neckHalfW + 0.005, drawY, 0]}>
        <boxGeometry args={[0.01, 0.011, neckD + 0.012]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>
      <mesh position={[-neckHalfW - 0.005, drawY, 0]}>
        <boxGeometry args={[0.01, 0.011, neckD + 0.012]} />
        <meshStandardMaterial color={strapColor} roughness={0.7} />
      </mesh>

      {/* Loose front tie-cord ends */}
      <mesh position={[-0.018, drawY - 0.042, neckHalfD + 0.014]} rotation={[0.14, 0, 0.18]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.085, 8]} />
        <meshStandardMaterial color={strapColor} roughness={0.75} />
      </mesh>
      <mesh position={[0.018, drawY - 0.045, neckHalfD + 0.014]} rotation={[0.14, 0, -0.22]}>
        <cylinderGeometry args={[0.0045, 0.0035, 0.09, 8]} />
        <meshStandardMaterial color={strapColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

/**
 * Soft, slightly oval/compressed woven polypropylene discharge spout sleeve
 * with subtle fabric creases and a flared stitched transition at the bag base.
 */
function SoftDischargeSpout({
  wovenTex,
  roughness,
  strapColor,
}: {
  wovenTex: THREE.CanvasTexture;
  roughness: number;
  strapColor: string;
}) {
  const { outerGeo, innerGeo, tiePoints } = useMemo(() => {
    const radialSegs = 36;
    const heightSegs = 14;
    const height = 0.21;

    const buildSleeve = (inset: number) => {
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let iy = 0; iy <= heightSegs; iy++) {
        const v = iy / heightSegs; // 0 at top (y=0), 1 at bottom (y=-height)
        const y = -v * height;

        // Soft flare at top stitched collar, gently tapering & compressing into oval under flap
        const topFlare = 0.025 * Math.exp(-v * 7);
        const rx = 0.155 + topFlare - v * 0.015 - inset;
        // Compressed in Z so the spout looks naturally pressed by the draped flap
        const rz = 0.135 + topFlare - v * 0.038 - inset;
        // Subtle forward lean (30-35 deg feel) without looking rigid
        const zShift = Math.sin(v * Math.PI * 0.5) * 0.035;

        for (let ix = 0; ix <= radialSegs; ix++) {
          const u = ix / radialSegs;
          const theta = u * Math.PI * 2;
          // Subtle natural fabric folds & creases along the sleeve
          const crease =
            (0.0065 * Math.sin(theta * 5 + v * 3.2) +
              0.0035 * Math.cos(theta * 3 - v * 4.5)) *
            Math.sin(v * Math.PI * 0.85);

          const x = (rx + crease) * Math.cos(theta);
          const z = (rz + crease * 0.8) * Math.sin(theta) + zShift;

          positions.push(x, y, z);
          uvs.push(u * 2, v);
        }
      }

      const rowStride = radialSegs + 1;
      for (let iy = 0; iy < heightSegs; iy++) {
        for (let ix = 0; ix < radialSegs; ix++) {
          const a = iy * rowStride + ix;
          const b = a + 1;
          const c = a + rowStride;
          const d = c + 1;
          indices.push(a, c, b);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Oval tie-cord path hugging the compressed sleeve near v = 0.72
    const tieV = 0.72;
    const tieY = -tieV * height;
    const tieZShift = Math.sin(tieV * Math.PI * 0.5) * 0.035;
    const tieRx = 0.155 - tieV * 0.015 + 0.007;
    const tieRz = 0.135 - tieV * 0.038 + 0.007;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const th = (i / 28) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          tieRx * Math.cos(th),
          tieY,
          tieRz * Math.sin(th) + tieZShift
        )
      );
    }

    return {
      outerGeo: buildSleeve(0),
      innerGeo: buildSleeve(0.008),
      tiePoints: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts, true),
        32,
        0.007,
        8,
        true
      ),
    };
  }, []);

  return (
    <group position={[0, 0, 0.01]}>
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
      <mesh geometry={tiePoints}>
        <meshStandardMaterial color={strapColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

/**
 * Continuous flexible woven polypropylene discharge cover flap.
 * Originates at the left edge of the bottom discharge area, drapes smoothly
 * downward across and over the discharge spout, and terminates securely at the right edge.
 */
function DrapedDischargeFlap({
  halfW,
  d,
  isCircular,
  wovenTex,
  roughness,
  seamColor,
}: {
  halfW: number;
  d: number;
  isCircular: boolean;
  wovenTex: THREE.CanvasTexture;
  roughness: number;
  seamColor: string;
}) {
  const { flapGeo, leftSeamGeo, rightSeamGeo } = useMemo(() => {
    const uSegs = 40; // Left (-X) to Right (+X)
    const vSegs = 20; // Back (-Z) to Front (+Z)
    const thickness = 0.014;
    const flapDepth = isCircular ? halfW * 1.18 : d * 0.68;
    const halfDepth = flapDepth / 2;
    const maxSpanX = isCircular ? halfW * 0.9 : halfW * 0.94;
    const drapeDepth = 0.235;

    // Helper to evaluate the base draped surface point at (u, v) in [0, 1]^2
    const evalSurface = (u: number, v: number): THREE.Vector3 => {
      const s = u * 2 - 1; // -1 (left) to +1 (right)
      const t = v * 2 - 1; // -1 (back) to +1 (front)

      // Subtle natural irregular textile edge along front/back hems
      const edgeWave =
        0.011 * Math.sin(u * Math.PI * 3 + 0.4) +
        0.005 * Math.cos(u * Math.PI * 5);
      const z = t * (halfDepth + edgeWave * (1 - 0.35 * s * s));

      // Follow circular perimeter for Circular bags so corners never float outside
      const edgeX = isCircular
        ? Math.sqrt(Math.max(0.04, maxSpanX * maxSpanX - z * z * 0.72))
        : maxSpanX;
      const x = s * edgeX;

      // Smooth draped catenary/spline profile: anchored at y=0 at left/right edges,
      // curving smoothly downward to cradle the spout in the center
      const archFactor = Math.pow(Math.max(0, 1 - s * s), 0.78);
      // Center pocket bulge where the spout gently presses against the underside of the flap
      const spoutPocket =
        0.018 * Math.exp(-(s * s) / 0.11 - (t * t) / 0.42);
      // Slight tautness at front/back hems vs fuller sag across the middle
      const zTension = 1 - 0.12 * t * t;
      // Subtle diagonal fabric folds radiating gently around the covered spout
      const edgeDamp = Math.sin(u * Math.PI);
      const folds =
        (0.0055 * Math.sin(u * Math.PI * 5 + v * Math.PI * 2) +
          0.003 * Math.cos(u * Math.PI * 7 - v * Math.PI * 3)) *
        edgeDamp;

      const y = -drapeDepth * archFactor * zTension - spoutPocket + folds;
      return new THREE.Vector3(x, y, z);
    };

    const cols = uSegs + 1;
    const rows = vSegs + 1;
    const gridPts: THREE.Vector3[] = [];
    const gridNorms: THREE.Vector3[] = [];

    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs;
      for (let iu = 0; iu <= uSegs; iu++) {
        const u = iu / uSegs;
        gridPts.push(evalSurface(u, v));
      }
    }

    // Compute smooth surface normals via central differences
    for (let iv = 0; iv <= vSegs; iv++) {
      for (let iu = 0; iu <= uSegs; iu++) {
        const pL = gridPts[iv * cols + Math.max(0, iu - 1)];
        const pR = gridPts[iv * cols + Math.min(uSegs, iu + 1)];
        const pD = gridPts[Math.max(0, iv - 1) * cols + iu];
        const pU = gridPts[Math.min(vSegs, iv + 1) * cols + iu];
        const du = new THREE.Vector3().subVectors(pR, pL);
        const dv = new THREE.Vector3().subVectors(pU, pD);
        const n = new THREE.Vector3().crossVectors(dv, du).normalize();
        gridNorms.push(n);
      }
    }

    // Build closed thickened fabric sheet (top surface + bottom surface + 4 stitched edges)
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    const halfT = thickness / 2;

    // Top layer vertices: [0 .. cols*rows - 1]
    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs;
      for (let iu = 0; iu <= uSegs; iu++) {
        const u = iu / uSegs;
        const idx = iv * cols + iu;
        const p = gridPts[idx];
        const n = gridNorms[idx];
        positions.push(p.x + n.x * halfT, p.y + n.y * halfT, p.z + n.z * halfT);
        uvs.push(u * 2, v * 1.4);
      }
    }

    // Bottom layer vertices: [cols*rows .. 2*cols*rows - 1]
    const botOffset = cols * rows;
    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs;
      for (let iu = 0; iu <= uSegs; iu++) {
        const u = iu / uSegs;
        const idx = iv * cols + iu;
        const p = gridPts[idx];
        const n = gridNorms[idx];
        positions.push(p.x - n.x * halfT, p.y - n.y * halfT, p.z - n.z * halfT);
        uvs.push(u * 2, v * 1.4);
      }
    }

    // Top & bottom faces
    for (let iv = 0; iv < vSegs; iv++) {
      for (let iu = 0; iu < uSegs; iu++) {
        const a = iv * cols + iu;
        const b = a + 1;
        const c = a + cols;
        const dIdx = c + 1;
        indices.push(a, c, b, b, c, dIdx);

        const ba = botOffset + a;
        const bb = botOffset + b;
        const bc = botOffset + c;
        const bd = botOffset + dIdx;
        indices.push(ba, bb, bc, bb, bd, bc);
      }
    }

    // Perimeter thickness walls (front/back hems + left/right attachment edges)
    for (let iu = 0; iu < uSegs; iu++) {
      // Back edge (iv = 0)
      const t0 = iu;
      const t1 = iu + 1;
      const b0 = botOffset + t0;
      const b1 = botOffset + t1;
      indices.push(t0, b0, t1, t1, b0, b1);

      // Front edge (iv = vSegs)
      const ft0 = vSegs * cols + iu;
      const ft1 = ft0 + 1;
      const fb0 = botOffset + ft0;
      const fb1 = botOffset + ft1;
      indices.push(ft0, ft1, fb0, ft1, fb1, fb0);
    }

    for (let iv = 0; iv < vSegs; iv++) {
      // Left edge (iu = 0)
      const lt0 = iv * cols;
      const lt1 = (iv + 1) * cols;
      const lb0 = botOffset + lt0;
      const lb1 = botOffset + lt1;
      indices.push(lt0, lt1, lb0, lt1, lb1, lb0);

      // Right edge (iu = uSegs)
      const rt0 = iv * cols + uSegs;
      const rt1 = (iv + 1) * cols + uSegs;
      const rb0 = botOffset + rt0;
      const rb1 = botOffset + rt1;
      indices.push(rt0, rb0, rt1, rt1, rb0, rb1);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    // Curved stitched seam strips along the left (u=0) and right (u=1) attachment edges
    const buildSeam = (uVal: number) => {
      const pts: THREE.Vector3[] = [];
      for (let iv = 0; iv <= 16; iv++) {
        const p = evalSurface(uVal, iv / 16);
        pts.push(new THREE.Vector3(p.x, p.y - 0.004, p.z));
      }
      return new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts),
        20,
        0.009,
        8,
        false
      );
    };

    return {
      flapGeo: geo,
      leftSeamGeo: buildSeam(0.015),
      rightSeamGeo: buildSeam(0.985),
    };
  }, [halfW, d, isCircular]);

  return (
    <group>
      <mesh geometry={flapGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={wovenTex}
          roughness={roughness}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={leftSeamGeo}>
        <meshStandardMaterial color={seamColor} roughness={0.65} />
      </mesh>
      <mesh geometry={rightSeamGeo}>
        <meshStandardMaterial color={seamColor} roughness={0.65} />
      </mesh>
    </group>
  );
}

export default function BottomGeometry({
  discharge,
  dims,
}: {
  discharge: DischargeOption | null;
  dims: BagDimensions;
}) {
  if (!discharge || discharge === "Flat Bottom") return null;

  const { w, d, halfW, halfD, botY, isCircular, wovenTex, strapColor, seamColor, roughness } =
    dims;

  return (
    <group position={[0, botY, 0]}>
      {discharge === "Duffle Bottom" && (
        <DuffleSkirtBottom
          w={w}
          d={d}
          halfW={halfW}
          halfD={halfD}
          isCircular={isCircular}
          wovenTex={wovenTex}
          strapColor={strapColor}
          roughness={roughness}
        />
      )}

      {discharge === "Discharge Spout" && (
        <group>
          <mesh position={[0, -0.12, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.14, 0.26, 24, 1, true]} />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <cylinderGeometry args={[0.15, 0.13, 0.258, 24, 1, true]} />
            <meshStandardMaterial color="#0D1114" side={THREE.BackSide} roughness={0.95} />
          </mesh>
          <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.155, 0.008, 8, 24]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
          <mesh position={[-0.012, -0.215, 0.16]} rotation={[0.18, 0, 0.2]}>
            <cylinderGeometry args={[0.004, 0.003, 0.075, 8]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
          <mesh position={[0.012, -0.218, 0.16]} rotation={[0.18, 0, -0.24]}>
            <cylinderGeometry args={[0.004, 0.003, 0.08, 8]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
        </group>
      )}

      {discharge === "Discharge Spout with Flap Bottom" && (
        /* Soft oval discharge spout + continuous draped woven PP fabric flap from left edge to right edge */
        <group>
          <SoftDischargeSpout
            wovenTex={wovenTex}
            roughness={roughness}
            strapColor={strapColor}
          />
          <DrapedDischargeFlap
            halfW={halfW}
            d={d}
            isCircular={isCircular}
            wovenTex={wovenTex}
            roughness={roughness}
            seamColor={seamColor}
          />
        </group>
      )}

      {discharge === "Discharge Spout with Conical Bottom" && (
        <group>
          <mesh
            position={[0, -0.09, 0]}
            rotation={[0, isCircular ? 0 : Math.PI / 4, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[
                isCircular ? halfW * 0.96 : halfW * 1.38,
                0.18,
                0.2,
                isCircular ? 32 : 4,
              ]}
            />
            <meshStandardMaterial map={wovenTex} roughness={roughness} />
          </mesh>
          <mesh position={[0, -0.25, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.14, 0.18, 24, 1, true]} />
            <meshStandardMaterial
              map={wovenTex}
              side={THREE.DoubleSide}
              roughness={roughness}
            />
          </mesh>
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.15, 0.13, 0.178, 24, 1, true]} />
            <meshStandardMaterial color="#0D1114" side={THREE.BackSide} roughness={0.95} />
          </mesh>
          <mesh position={[0, -0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.152, 0.0075, 8, 24]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
          <mesh position={[-0.012, -0.305, 0.156]} rotation={[0.18, 0, 0.2]}>
            <cylinderGeometry args={[0.004, 0.003, 0.075, 8]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
          <mesh position={[0.012, -0.308, 0.156]} rotation={[0.18, 0, -0.24]}>
            <cylinderGeometry args={[0.004, 0.003, 0.08, 8]} />
            <meshStandardMaterial color={strapColor} roughness={0.75} />
          </mesh>
        </group>
      )}
    </group>
  );
}
