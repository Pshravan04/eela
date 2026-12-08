"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createGemstoneMaterial, createMetalMaterial } from "@/lib/jewelleryMaterials";

interface ModelProps {
  hovered: boolean;
}

/**
 * Generates a subtle micro-roughness texture for realistic metal surface variation
 * (fine manufacturing polish & micro-grain, never replacing 3D geometry).
 */
function createMicroMetalRoughnessMap() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 185 + Math.floor(Math.random() * 55);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Single 3D Oxidised 925 Sterling Silver Jhumka Earring built from real 3D components:
 * - Stepped sunburst stud + 20 perimeter spikes/beads + concentric rope rings + ear post & clutch
 * - Interlocking jump rings
 * - LatheGeometry dome with dark oxidised recesses + raised 3D silver rope bands & InstancedMesh granulation
 * - 16 rim eyelet loops -> 16 chain jump links -> 16 polished silver ghungroo spheres
 */
function SingleJhumka({
  position,
  rotation,
  swayOffset = 0,
  oxidisedMat,
  brightSilverMat,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  swayOffset?: number;
  oxidisedMat: THREE.MeshPhysicalMaterial;
  brightSilverMat: THREE.MeshPhysicalMaterial;
}) {
  const domePivotRef = useRef<THREE.Group>(null);
  const beadsInstRef = useRef<THREE.InstancedMesh>(null);
  const ghungrooInstRef = useRef<THREE.InstancedMesh>(null);

  const bellGeom = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.03, 0.44),
      new THREE.Vector2(0.22, 0.4),
      new THREE.Vector2(0.41, 0.26),
      new THREE.Vector2(0.54, 0.05),
      new THREE.Vector2(0.58, -0.14),
      new THREE.Vector2(0.52, -0.16),
      new THREE.Vector2(0.47, 0.02),
      new THREE.Vector2(0.19, 0.32),
      new THREE.Vector2(0.03, 0.36),
    ];
    const g = new THREE.LatheGeometry(pts, 72);
    g.computeVertexNormals();
    return g;
  }, []);

  const beadGeom = useMemo(() => new THREE.SphereGeometry(1, 14, 14), []);

  // Compute all granulation bead transforms (stud + dome)
  const beadTransforms = useMemo(() => {
    const list: { pos: [number, number, number]; scale: number }[] = [];
    // Stud inner (8) & mid (14) & outer (20)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      list.push({
        pos: [Math.cos(a) * 0.145, 0.88 + Math.sin(a) * 0.145, 0.03],
        scale: 0.02,
      });
    }
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      list.push({
        pos: [Math.cos(a) * 0.235, 0.88 + Math.sin(a) * 0.235, 0.03],
        scale: 0.022,
      });
    }
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      list.push({
        pos: [Math.cos(a) * 0.335, 0.88 + Math.sin(a) * 0.335, 0],
        scale: 0.03,
      });
    }
    return list;
  }, []);

  const domeBeadTransforms = useMemo(() => {
    const list: { pos: [number, number, number]; scale: number }[] = [];
    const tiers = [
      { y: 0.34, r: 0.3, count: 18, scale: 0.023 },
      { y: 0.2, r: 0.45, count: 26, scale: 0.024 },
      { y: 0.02, r: 0.55, count: 32, scale: 0.025 },
    ];
    tiers.forEach((tier) => {
      for (let i = 0; i < tier.count; i++) {
        const a = (i / tier.count) * Math.PI * 2;
        list.push({
          pos: [Math.cos(a) * tier.r, tier.y, Math.sin(a) * tier.r],
          scale: tier.scale,
        });
      }
    });
    return list;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (beadsInstRef.current) {
      beadTransforms.forEach((b, i) => {
        dummy.position.set(...b.pos);
        dummy.scale.setScalar(b.scale);
        dummy.updateMatrix();
        beadsInstRef.current!.setMatrixAt(i, dummy.matrix);
      });
      beadsInstRef.current.instanceMatrix.needsUpdate = true;
    }
    if (ghungrooInstRef.current) {
      domeBeadTransforms.forEach((b, i) => {
        dummy.position.set(...b.pos);
        dummy.scale.setScalar(b.scale);
        dummy.updateMatrix();
        ghungrooInstRef.current!.setMatrixAt(i, dummy.matrix);
      });
      ghungrooInstRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [beadTransforms, domeBeadTransforms]);

  useEffect(() => {
    return () => {
      bellGeom.dispose();
      beadGeom.dispose();
    };
  }, [bellGeom, beadGeom]);

  useFrame((state) => {
    if (!domePivotRef.current) return;
    const t = state.clock.getElapsedTime() + swayOffset;
    // Extremely subtle natural hanging sway of the bell below the jump ring
    domePivotRef.current.rotation.z = Math.sin(t * 1.15) * 0.032;
    domePivotRef.current.rotation.x = Math.cos(t * 0.85) * 0.018;
  });

  const studSpikes = Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2);
  const rimDrops = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);

  return (
    <group position={position} rotation={rotation}>
      {/* Stud Base & Sunburst */}
      <group position={[0, 0.88, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={oxidisedMat} castShadow>
          <cylinderGeometry args={[0.31, 0.31, 0.048, 48]} />
        </mesh>
        {[0.28, 0.19, 0.1].map((rad, idx) => (
          <mesh key={idx} position={[0, 0, 0.025]} material={brightSilverMat}>
            <torusGeometry args={[rad, 0.014, 14, 48]} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.038]} material={brightSilverMat}>
          <sphereGeometry args={[0.044, 18, 18]} />
        </mesh>

        {/* Sunburst perimeter spikes */}
        {studSpikes.map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 0.378, Math.sin(ang) * 0.378, 0]}
            rotation={[0, 0, ang - Math.PI / 2]}
            material={brightSilverMat}
          >
            <coneGeometry args={[0.016, 0.048, 10]} />
          </mesh>
        ))}

        {/* Rear Ear Post & Butterfly Clutch */}
        <mesh
          position={[0, 0, -0.14]}
          rotation={[Math.PI / 2, 0, 0]}
          material={brightSilverMat}
        >
          <cylinderGeometry args={[0.014, 0.014, 0.24, 12]} />
        </mesh>
        <mesh position={[0, 0, -0.21]} material={brightSilverMat}>
          <torusGeometry args={[0.055, 0.014, 12, 24]} />
        </mesh>
      </group>

      {/* Instanced Stud Granulation Spheres */}
      <instancedMesh
        ref={beadsInstRef}
        args={[beadGeom, brightSilverMat, beadTransforms.length]}
      />

      {/* Stud Bottom Eyelet & Connecting Jump Ring */}
      <mesh position={[0, 0.53, 0]} material={brightSilverMat}>
        <torusGeometry args={[0.042, 0.014, 12, 24]} />
      </mesh>
      <mesh
        position={[0, 0.47, 0]}
        rotation={[0, Math.PI / 2, 0]}
        material={brightSilverMat}
      >
        <torusGeometry args={[0.055, 0.016, 14, 32]} />
      </mesh>

      {/* Suspended Dome & Ghungroos (Gentle Hanging Motion) */}
      <group ref={domePivotRef} position={[0, 0.44, 0]}>
        <group position={[0, -0.46, 0]}>
          {/* Top Dome Eyelet */}
          <mesh position={[0, 0.44, 0]} material={brightSilverMat}>
            <torusGeometry args={[0.042, 0.014, 12, 24]} />
          </mesh>

          {/* Dark Oxidised Bell Dome */}
          <mesh geometry={bellGeom} material={oxidisedMat} castShadow receiveShadow />

          {/* Raised 3D Filigree Rope Bands */}
          {[0.38, 0.27, 0.12, -0.06, -0.15].map((y, idx) => {
            const r =
              idx === 0 ? 0.24 : idx === 1 ? 0.39 : idx === 2 ? 0.5 : idx === 3 ? 0.56 : 0.58;
            return (
              <mesh
                key={idx}
                position={[0, y, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={brightSilverMat}
              >
                <torusGeometry args={[r, 0.016, 14, 64]} />
              </mesh>
            );
          })}

          {/* Instanced Dome Granulation Beads */}
          <instancedMesh
            ref={ghungrooInstRef}
            args={[beadGeom, brightSilverMat, domeBeadTransforms.length]}
          />

          {/* 16 Rim Eyelets -> Chain Jump Links -> Polished Silver Ghungroo Drops */}
          {rimDrops.map((ang, i) => {
            const r = 0.565;
            return (
              <group
                key={i}
                position={[Math.cos(ang) * r, -0.2, Math.sin(ang) * r]}
                rotation={[0, -ang, 0]}
              >
                <mesh material={brightSilverMat}>
                  <torusGeometry args={[0.04, 0.012, 10, 20]} />
                </mesh>
                <mesh
                  position={[0, -0.06, 0]}
                  rotation={[0, Math.PI / 2, 0]}
                  material={brightSilverMat}
                >
                  <torusGeometry args={[0.032, 0.01, 10, 20]} />
                </mesh>
                <mesh
                  position={[0, -0.135, 0]}
                  material={brightSilverMat}
                  castShadow
                >
                  <sphereGeometry args={[0.066, 20, 20]} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
}

/**
 * Matching Pair of 3D Oxidised 925 Sterling Silver Jhumkas.
 */
export function KashiJhumkaPair3D({ hovered }: ModelProps) {
  const pairRef = useRef<THREE.Group>(null);
  const roughMap = useMemo(() => createMicroMetalRoughnessMap(), []);

  const oxidisedMat = useMemo(() => {
    const m = createMetalMaterial("oxidised-silver");
    m.roughnessMap = roughMap;
    return m;
  }, [roughMap]);

  const brightSilverMat = useMemo(() => {
    const m = createMetalMaterial("silver");
    m.roughnessMap = roughMap;
    return m;
  }, [roughMap]);

  useEffect(() => {
    return () => {
      roughMap.dispose();
      oxidisedMat.dispose();
      brightSilverMat.dispose();
    };
  }, [roughMap, oxidisedMat, brightSilverMat]);

  useFrame((_, delta) => {
    if (!pairRef.current) return;
    const targetScale = hovered ? 0.88 : 0.84;
    const s = THREE.MathUtils.lerp(pairRef.current.scale.x, targetScale, 0.07);
    pairRef.current.scale.setScalar(s);
    pairRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={pairRef} scale={0.84}>
      <SingleJhumka
        position={[-0.74, 0.05, 0.08]}
        rotation={[0.08, 0.24, 0.04]}
        swayOffset={0}
        oxidisedMat={oxidisedMat}
        brightSilverMat={brightSilverMat}
      />
      <SingleJhumka
        position={[0.74, -0.05, -0.08]}
        rotation={[0.08, -0.22, -0.04]}
        swayOffset={1.6}
        oxidisedMat={oxidisedMat}
        brightSilverMat={brightSilverMat}
      />
    </group>
  );
}

/**
 * Custom faceted 3D pear-cut gemstone geometry.
 */
function createPearGemGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.34);
  shape.bezierCurveTo(0.14, 0.14, 0.24, -0.04, 0.22, -0.16);
  shape.bezierCurveTo(0.2, -0.29, 0.1, -0.34, 0, -0.34);
  shape.bezierCurveTo(-0.1, -0.34, -0.2, -0.29, -0.22, -0.16);
  shape.bezierCurveTo(-0.24, -0.04, -0.14, 0.14, 0, 0.34);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geom.center();
  geom.computeVertexNormals();
  return geom;
}

/**
 * 3D Sterling Silver & Sapphire Necklace with full 360° cable chain links,
 * rear lobster clasp, infinity-twist pendant, pavé diamonds, and 3-prong pear sapphire.
 */
export function NoorSapphireNecklace3D({ hovered }: ModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pendantRef = useRef<THREE.Group>(null);
  const linksInstRef = useRef<THREE.InstancedMesh>(null);
  const paveInstRef = useRef<THREE.InstancedMesh>(null);

  const silverMat = useMemo(() => createMetalMaterial("silver"), []);
  const sapphireMat = useMemo(() => createGemstoneMaterial("sapphire"), []);
  const diamondMat = useMemo(() => createGemstoneMaterial("diamond"), []);

  const linkGeom = useMemo(() => new THREE.TorusGeometry(0.028, 0.008, 10, 20), []);
  const paveGeom = useMemo(() => new THREE.OctahedronGeometry(0.022, 0), []);
  const pearGemGeom = useMemo(() => createPearGemGeometry(), []);

  // Complete 3D collar chain loop (front V drape + rear collar + clasp)
  const chainMatrices = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0.36, 0.24), // front bail center
        new THREE.Vector3(0.45, 0.72, 0.18),
        new THREE.Vector3(0.84, 1.06, -0.18),
        new THREE.Vector3(0.65, 1.18, -0.78),
        new THREE.Vector3(0.0, 1.2, -1.05), // rear clasp point
        new THREE.Vector3(-0.65, 1.18, -0.78),
        new THREE.Vector3(-0.84, 1.06, -0.18),
        new THREE.Vector3(-0.45, 0.72, 0.18),
      ],
      true
    );

    const count = 64;
    const mats: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      dummy.position.copy(pt);
      dummy.quaternion.setFromUnitVectors(up, tan);
      if (i % 2 === 0) dummy.rotateY(Math.PI / 2);
      dummy.scale.set(1, 1.45, 0.85);
      dummy.updateMatrix();
      mats.push(dummy.matrix.clone());
    }
    return mats;
  }, []);

  const twistLeftGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.36, 0.02),
      new THREE.Vector3(0.08, 0.18, 0.05),
      new THREE.Vector3(-0.14, -0.06, 0.04),
      new THREE.Vector3(-0.26, -0.38, 0.0),
      new THREE.Vector3(-0.14, -0.62, -0.02),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.036, 20, false);
  }, []);

  const twistRightGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.32, -0.02),
      new THREE.Vector3(0.18, 0.1, -0.03),
      new THREE.Vector3(-0.02, -0.12, 0.02),
      new THREE.Vector3(0.24, -0.36, 0.02),
      new THREE.Vector3(0.15, -0.62, -0.02),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.032, 20, false);
  }, []);

  const pavePositions = useMemo<[number, number, number][]>(
    () => [
      [0.14, 0.14, 0.01],
      [0.09, 0.06, 0.03],
      [0.03, -0.02, 0.045],
      [-0.04, -0.1, 0.05],
      [-0.1, -0.18, 0.045],
      [-0.15, -0.26, 0.035],
    ],
    []
  );

  useEffect(() => {
    if (linksInstRef.current) {
      chainMatrices.forEach((m, i) => {
        linksInstRef.current!.setMatrixAt(i, m);
      });
      linksInstRef.current.instanceMatrix.needsUpdate = true;
    }
    if (paveInstRef.current) {
      const dummy = new THREE.Object3D();
      pavePositions.forEach((p, i) => {
        dummy.position.set(...p);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        paveInstRef.current!.setMatrixAt(i, dummy.matrix);
      });
      paveInstRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [chainMatrices, pavePositions]);

  useEffect(() => {
    return () => {
      silverMat.dispose();
      sapphireMat.dispose();
      diamondMat.dispose();
      linkGeom.dispose();
      paveGeom.dispose();
      pearGemGeom.dispose();
      twistLeftGeom.dispose();
      twistRightGeom.dispose();
    };
  }, [
    silverMat,
    sapphireMat,
    diamondMat,
    linkGeom,
    paveGeom,
    pearGemGeom,
    twistLeftGeom,
    twistRightGeom,
  ]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetScale = hovered ? 0.94 : 0.9;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.07);
    groupRef.current.scale.setScalar(s);
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.025 - 0.18;
    groupRef.current.rotation.y += delta * 0.1;

    if (pendantRef.current) {
      pendantRef.current.rotation.z = Math.sin(t * 1.1) * 0.022;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.18, 0]} scale={0.9}>
      {/* Full 360° Linked Sterling Silver Chain */}
      <instancedMesh
        ref={linksInstRef}
        args={[linkGeom, silverMat, chainMatrices.length]}
        castShadow
      />

      {/* Rear Lobster Clasp & Extender Ring */}
      <group position={[0, 1.2, -1.06]}>
        <mesh material={silverMat}>
          <torusGeometry args={[0.055, 0.015, 12, 24]} />
        </mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={silverMat}>
          <capsuleGeometry args={[0.022, 0.06, 8, 16]} />
        </mesh>
      </group>

      {/* Front Bail Connector & Infinity-Twist Sapphire Pendant */}
      <group ref={pendantRef} position={[0, 0, 0.24]}>
        <mesh position={[0, 0.37, 0]} rotation={[0, Math.PI / 2, 0]} material={silverMat}>
          <torusGeometry args={[0.055, 0.016, 14, 32]} />
        </mesh>

        <mesh geometry={twistLeftGeom} material={silverMat} castShadow />
        <mesh geometry={twistRightGeom} material={silverMat} castShadow />

        <instancedMesh
          ref={paveInstRef}
          args={[paveGeom, diamondMat, pavePositions.length]}
        />

        <group position={[0, -0.45, 0.01]}>
          <mesh
            geometry={pearGemGeom}
            material={sapphireMat}
            scale={0.78}
            castShadow
          />
          {[
            [0, 0.25, 0.04],
            [-0.14, -0.2, 0.04],
            [0.14, -0.2, 0.04],
          ].map((pPos, idx) => (
            <mesh
              key={idx}
              position={pPos as [number, number, number]}
              material={silverMat}
            >
              <sphereGeometry args={[0.022, 12, 12]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

/**
 * Standalone 3D 18K Gold Infinity Cuff Bracelet (zero wrist photo).
 * Features a beveled flat-profile open cuff with rounded rear terminals,
 * inner engraved hallmark band, and sculpted 3D infinity centerpiece.
 */
export function ElaraInfinityCuff3D({ hovered }: ModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const roughMap = useMemo(() => createMicroMetalRoughnessMap(), []);

  const goldMat = useMemo(() => {
    const m = createMetalMaterial("18k-gold");
    m.roughnessMap = roughMap;
    return m;
  }, [roughMap]);

  const cuffGeom = useMemo(() => {
    const outerRx = 0.96;
    const outerRz = 0.78;
    const thickness = 0.085;
    const shape = new THREE.Shape();

    const segs = 84;
    const startAng = -Math.PI * 0.34;
    const totalAng = Math.PI * 1.68;

    for (let i = 0; i <= segs; i++) {
      const ang = startAng + (i / segs) * totalAng;
      const x = Math.cos(ang) * outerRx;
      const y = Math.sin(ang) * outerRz;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = segs; i >= 0; i--) {
      const ang = startAng + (i / segs) * totalAng;
      const x = Math.cos(ang) * (outerRx - thickness);
      const y = Math.sin(ang) * (outerRz - thickness);
      shape.lineTo(x, y);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 6,
      curveSegments: 84,
    });
    geom.center();
    geom.rotateX(Math.PI / 2);
    geom.computeVertexNormals();
    return geom;
  }, []);

  const infinityGeom = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = 96;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (0.36 * Math.cos(t)) / denom;
      const y = (0.36 * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t) * 0.03;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, 128, 0.044, 24, true);
  }, []);

  useEffect(() => {
    return () => {
      roughMap.dispose();
      goldMat.dispose();
      cuffGeom.dispose();
      infinityGeom.dispose();
    };
  }, [roughMap, goldMat, cuffGeom, infinityGeom]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = hovered ? 1.0 : 0.95;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.07);
    groupRef.current.scale.setScalar(s);
    // Slow elegant rotation showing front infinity knot, side thickness, and rear cuff opening
    groupRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={groupRef} rotation={[0.32, 0.35, -0.12]} scale={0.95}>
      <mesh geometry={cuffGeom} material={goldMat} castShadow receiveShadow />

      {/* Soldered Collar Wraps flanking the Infinity Centerpiece */}
      {[-0.36, 0.36].map((xPos, idx) => (
        <mesh
          key={idx}
          position={[xPos, 0, 0.72]}
          rotation={[0, Math.PI / 2, 0]}
          material={goldMat}
        >
          <torusGeometry args={[0.055, 0.016, 14, 28]} />
        </mesh>
      ))}

      {/* Sculpted 3D Infinity (∞) Centerpiece */}
      <mesh
        geometry={infinityGeom}
        material={goldMat}
        position={[0, 0, 0.75]}
        castShadow
        receiveShadow
      />
    </group>
  );
}
