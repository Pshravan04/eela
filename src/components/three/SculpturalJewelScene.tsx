"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function SculptedJewelObject() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    const targetX = state.pointer.y * 0.18;
    const targetZ = -state.pointer.x * 0.15;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.04
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetZ,
      0.04
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Primary sculpted gold band */}
        <mesh rotation={[Math.PI / 3.2, 0.2, 0.15]} castShadow>
          <torusGeometry args={[1.25, 0.16, 48, 128]} />
          <meshPhysicalMaterial
            color="#d6b478"
            metalness={0.96}
            roughness={0.14}
            clearcoat={0.4}
            clearcoatRoughness={0.1}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Interlocking slender champagne band */}
        <mesh rotation={[-Math.PI / 3.5, 0.5, -0.3]} castShadow>
          <torusGeometry args={[1.05, 0.08, 40, 120]} />
          <meshPhysicalMaterial
            color="#e5cfa8"
            metalness={0.94}
            roughness={0.18}
            clearcoat={0.3}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Suspended luminous freshwater pearl */}
        <mesh position={[0, 0.05, 0]} castShadow>
          <sphereGeometry args={[0.38, 48, 48]} />
          <meshPhysicalMaterial
            color="#f6f1e7"
            metalness={0.05}
            roughness={0.12}
            iridescence={0.65}
            iridescenceIOR={1.35}
            clearcoat={0.9}
            clearcoatRoughness={0.08}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function SculpturalJewelScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const raf = requestAnimationFrame(() => {
      setReducedMotion(mq.matches);
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (!gl) setWebglReady(false);
      } catch {
        setWebglReady(false);
      }
    });
    mq.addEventListener("change", handler);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", handler);
    };
  }, []);

  if (reducedMotion || !webglReady) {
    return (
      <div className="relative w-full h-full min-h-[380px] bg-cream overflow-hidden">
        <Image
          src="/images/campaign/storytelling-craft.jpg"
          alt="EELA sculpted gold jewellery composition"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] bg-cream/60">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 4.6], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} color="#f8f6f1" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.2}
          color="#fff4e0"
          castShadow
        />
        <SculptedJewelObject />
        <ContactShadows
          position={[0, -1.75, 0]}
          opacity={0.28}
          scale={6}
          blur={2.4}
          far={4}
          color="#30251f"
        />
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3}
              color="#fff8eb"
              scale={[10, 4, 1]}
              position={[0, 5, -3]}
            />
            <Lightformer
              form="circle"
              intensity={2}
              color="#f3dfc1"
              scale={4}
              position={[-5, 2, 2]}
            />
            <Lightformer
              form="ring"
              intensity={1.8}
              color="#ffffff"
              scale={5}
              position={[5, -1, 3]}
            />
          </group>
        </Environment>
      </Canvas>
      <p className="pointer-events-none absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
        Interactive 3D · Move cursor to tilt
      </p>
    </div>
  );
}
