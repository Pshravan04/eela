"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface RingAnimState {
  bandProgress: number; // 0..1 drawRange of comfort-fit shank
  moltenScale: number; // 0..1 molten gold droplet in Scene 02
  moltenOpacity: number;
  galleryScale: number; // 0..1 gallery rings in Scene 04
  prongSpread: number; // 1 = wide open, 0 = seated, -0.06 = cinched around diamond
  prongY: number; // vertical assembly offset
  diamondY: number; // 0.9 -> 0.08 descent into setting
  diamondScale: number; // 0..1
  paveScale: number; // 0..1
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

export const INITIAL_RING_ANIM: RingAnimState = {
  bandProgress: 0,
  moltenScale: 0,
  moltenOpacity: 0,
  galleryScale: 0,
  prongSpread: 0.16,
  prongY: 0.35,
  diamondY: 0.95,
  diamondScale: 0,
  paveScale: 0,
  rotX: 0.15,
  rotY: -0.6,
  rotZ: 0,
  scale: 1,
};

export const HERO_RING_POSE = {
  rotX: 0.34,
  rotY: 0.52,
  rotZ: -0.22,
  scale: 1,
};

function createComfortBandGeometry() {
  const innerR = 0.89;
  const outerR = 1.03;
  const halfW = 0.11;
  const points: THREE.Vector2[] = [];

  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    const rCenter = (innerR + outerR) / 2;
    const rAmp = (outerR - innerR) / 2;
    const x = rCenter + cos * rAmp * (cos > 0 ? 1.06 : 0.92);
    const y = sin * halfW;
    points.push(new THREE.Vector2(x, y));
  }

  const geom = new THREE.LatheGeometry(points, 128);
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createDiamondGeometry() {
  const radialSegments = 16;
  const tableR = 0.165;
  const girdleR = 0.285;
  const crownH = 0.105;
  const pavilionH = 0.235;

  const positions: number[] = [];
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  const tableCenter = new THREE.Vector3(0, crownH, 0);
  const culet = new THREE.Vector3(0, -pavilionH, 0);

  for (let i = 0; i < radialSegments; i++) {
    const a0 = (i / radialSegments) * Math.PI * 2;
    const a1 = ((i + 1) / radialSegments) * Math.PI * 2;

    const t0 = new THREE.Vector3(Math.cos(a0) * tableR, crownH, Math.sin(a0) * tableR);
    const t1 = new THREE.Vector3(Math.cos(a1) * tableR, crownH, Math.sin(a1) * tableR);
    const g0 = new THREE.Vector3(Math.cos(a0) * girdleR, 0, Math.sin(a0) * girdleR);
    const g1 = new THREE.Vector3(Math.cos(a1) * girdleR, 0, Math.sin(a1) * girdleR);

    pushTri(tableCenter, t1, t0);
    pushTri(t0, t1, g1);
    pushTri(t0, g1, g0);
    pushTri(g0, g1, culet);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.computeVertexNormals();
  return geom;
}

interface RingModelProps {
  animRef: React.MutableRefObject<RingAnimState>;
  isInteractive: boolean;
  hovered: boolean;
}

export function RingModel({
  animRef,
  isInteractive,
  hovered,
}: RingModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const moltenRef = useRef<THREE.Mesh>(null);
  const galleryRef = useRef<THREE.Group>(null);
  const diamondRef = useRef<THREE.Mesh>(null);
  const paveRef = useRef<THREE.Group>(null);
  const prongRefs = useRef<(THREE.Group | null)[]>([]);

  const shankGeom = useMemo(() => createComfortBandGeometry(), []);
  const diamondGeom = useMemo(() => createDiamondGeometry(), []);
  const totalIndexCount = useMemo(
    () => (shankGeom.index ? shankGeom.index.count : 0),
    [shankGeom]
  );

  // Subtle idle float phase & cursor smoothing in hero state
  const floatTime = useRef(0);

  useEffect(() => {
    return () => {
      shankGeom.dispose();
      diamondGeom.dispose();
    };
  }, [shankGeom, diamondGeom]);

  const prongAngles = [
    Math.PI * 0.25,
    Math.PI * 0.75,
    Math.PI * 1.25,
    Math.PI * 1.75,
  ];
  const paveAngles = [-0.52, -0.39, -0.26, 0.26, 0.39, 0.52];

  useFrame((state, delta) => {
    const a = animRef.current;

    // 1. Progressive circumference drawRange on the comfort-fit band
    if (totalIndexCount > 0) {
      const clamped = Math.max(0, Math.min(1, a.bandProgress));
      // LatheGeometry builds triangle indices in column strips of 6 * 28
      const count = Math.floor(clamped * totalIndexCount);
      shankGeom.setDrawRange(0, count);
    }

    // 2. Molten gold form (Scene 02)
    if (moltenRef.current) {
      moltenRef.current.visible = a.moltenScale > 0.005;
      moltenRef.current.scale.setScalar(a.moltenScale);
      const mat = moltenRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = a.moltenOpacity;
    }

    // 3. Gallery & 4-prong setting (Scene 04)
    if (galleryRef.current) {
      galleryRef.current.visible = a.galleryScale > 0.005;
      galleryRef.current.scale.setScalar(a.galleryScale);
    }

    prongAngles.forEach((angle, idx) => {
      const pGroup = prongRefs.current[idx];
      if (!pGroup) return;
      const r = 0.245 + a.prongSpread;
      pGroup.position.set(
        Math.cos(angle) * r,
        0.04 + a.prongY,
        Math.sin(angle) * r
      );
      const cinch = 0.22 - a.prongSpread * 0.8;
      pGroup.rotation.set(-Math.sin(angle) * cinch, 0, Math.cos(angle) * cinch);
    });

    // 4. Diamond descent & seating (Scene 05)
    if (diamondRef.current) {
      diamondRef.current.visible = a.diamondScale > 0.005;
      diamondRef.current.position.y = a.diamondY;
      diamondRef.current.scale.setScalar(a.diamondScale);
    }

    // 5. Pavé shoulder accents
    if (paveRef.current) {
      paveRef.current.visible = a.paveScale > 0.005;
      paveRef.current.scale.setScalar(a.paveScale);
    }

    // 6. Group transform: GSAP-driven during cinematic, cursor-reactive in hero
    if (groupRef.current) {
      if (!isInteractive) {
        groupRef.current.rotation.set(a.rotX, a.rotY, a.rotZ);
        groupRef.current.scale.setScalar(a.scale);
        groupRef.current.position.y = 0;
      } else {
        floatTime.current += delta;
        // Ramp interactive pointer & float influence gently from 0 -> 1 over ~1.5s so there is zero snap at handoff
        const ramp = Math.min(1, floatTime.current / 1.5);
        const smoothRamp = ramp * ramp * (3 - 2 * ramp);

        const idleY = Math.sin(floatTime.current * 1.25) * 0.045 * smoothRamp;
        const targetRotX =
          HERO_RING_POSE.rotX + state.pointer.y * 0.12 * smoothRamp;
        const targetRotY =
          HERO_RING_POSE.rotY +
          (state.pointer.x * 0.2 + Math.sin(floatTime.current * 0.45) * 0.07) *
            smoothRamp;
        const targetRotZ =
          HERO_RING_POSE.rotZ - state.pointer.x * 0.09 * smoothRamp;
        const targetScale = hovered ? 1.045 : 1.0;

        groupRef.current.position.y = THREE.MathUtils.lerp(
          groupRef.current.position.y,
          idleY,
          0.035
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetRotX,
          0.035
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetRotY,
          0.035
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          targetRotZ,
          0.035
        );
        const nextScale = THREE.MathUtils.lerp(
          groupRef.current.scale.x,
          targetScale,
          0.045
        );
        groupRef.current.scale.setScalar(nextScale);
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Center the visual bounding box at (0,0,0) so top diamond crown and bottom band have equal margins */}
      <group position={[0, -0.22, 0]}>
        {/* Refined Molten Gold Form (Scene 02) */}
      <mesh ref={moltenRef} position={[0, -0.35, 0]} visible={false}>
        <sphereGeometry args={[0.38, 48, 48]} />
        <meshPhysicalMaterial
          color="#DFBE80"
          metalness={0.96}
          roughness={0.12}
          clearcoat={0.5}
          transparent
          opacity={0}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Comfort-Fit 18k Gold Shank */}
      <mesh geometry={shankGeom} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#E3C387"
          metalness={0.96}
          roughness={0.085}
          clearcoat={0.4}
          clearcoatRoughness={0.06}
          envMapIntensity={1.55}
        />
      </mesh>

      {/* Solitaire Basket & Four Tapered Prongs */}
      <group position={[0, 1.13, 0]}>
        <group ref={galleryRef} visible={false}>
          <mesh position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.205, 0.022, 24, 64]} />
            <meshPhysicalMaterial
              color="#DFBE80"
              metalness={0.96}
              roughness={0.09}
              envMapIntensity={1.55}
            />
          </mesh>
          <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.14, 0.018, 24, 64]} />
            <meshPhysicalMaterial
              color="#DFBE80"
              metalness={0.96}
              roughness={0.09}
              envMapIntensity={1.55}
            />
          </mesh>

          {prongAngles.map((_, idx) => (
            <group
              key={idx}
              ref={(el) => {
                prongRefs.current[idx] = el;
              }}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.02, 0.032, 0.27, 24]} />
                <meshPhysicalMaterial
                  color="#E5C78D"
                  metalness={0.97}
                  roughness={0.08}
                  envMapIntensity={1.6}
                />
              </mesh>
              <mesh position={[0, 0.135, 0]}>
                <sphereGeometry args={[0.022, 16, 16]} />
                <meshPhysicalMaterial
                  color="#E5C78D"
                  metalness={0.97}
                  roughness={0.08}
                  envMapIntensity={1.6}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Brilliant-Cut Faceted Diamond */}
        <mesh
          ref={diamondRef}
          geometry={diamondGeom}
          position={[0, 0.95, 0]}
          visible={false}
          castShadow
        >
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.02}
            roughness={0.015}
            transmission={0.94}
            ior={2.417}
            thickness={0.9}
            iridescence={0.35}
            iridescenceIOR={1.8}
            specularIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={3.2}
            flatShading
          />
        </mesh>
      </group>

      {/* Pavé Shoulder Diamonds */}
      <group ref={paveRef} visible={false}>
        {paveAngles.map((ang, i) => {
          const r = 1.035;
          const x = Math.sin(ang) * r;
          const y = Math.cos(ang) * r;
          return (
            <group key={i} position={[x, y, 0]} rotation={[0, 0, -ang]}>
              <mesh
                scale={0.135}
                geometry={diamondGeom}
                position={[0, 0.01, 0]}
              >
                <meshPhysicalMaterial
                  color="#ffffff"
                  metalness={0.04}
                  roughness={0.02}
                  transmission={0.9}
                  ior={2.4}
                  iridescence={0.3}
                  envMapIntensity={2.8}
                  flatShading
                />
              </mesh>
              <mesh position={[0, 0, 0.042]}>
                <sphereGeometry args={[0.014, 12, 12]} />
                <meshPhysicalMaterial
                  color="#E3C387"
                  metalness={0.96}
                  roughness={0.1}
                />
              </mesh>
              <mesh position={[0, 0, -0.042]}>
                <sphereGeometry args={[0.014, 12, 12]} />
                <meshPhysicalMaterial
                  color="#E3C387"
                  metalness={0.96}
                  roughness={0.1}
                />
              </mesh>
            </group>
          );
        })}
      </group>
      </group>
    </group>
  );
}
