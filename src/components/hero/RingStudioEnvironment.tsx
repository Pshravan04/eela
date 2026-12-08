"use client";

import { Environment, Lightformer } from "@react-three/drei";

export function RingStudioEnvironment({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      <ambientLight intensity={0.65} color="#fffcf5" />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.9}
        color="#fff7e8"
        castShadow={!isMobile}
      />
      <pointLight position={[-4, 2, 4]} intensity={1.1} color="#f6e6cb" />
      <Environment resolution={isMobile ? 256 : 512}>
        <color attach="background" args={["#f7f3eb"]} />
        <Lightformer
          form="rect"
          intensity={5.5}
          color="#ffffff"
          scale={[12, 3.5, 1]}
          position={[0, 6.5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#fff4df"
          scale={[2.5, 10, 1]}
          position={[-5.5, 1.5, 3]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.8}
          color="#ffffff"
          scale={[2, 10, 1]}
          position={[5.5, 1.5, 2]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="circle"
          intensity={3}
          color="#fff9ee"
          scale={3.5}
          position={[0, -3, 5]}
        />
        <Lightformer
          form="rect"
          intensity={0.12}
          color="#241b15"
          scale={[4, 10, 1]}
          position={[-3.5, -2, -4]}
          rotation={[0, Math.PI / 4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.12}
          color="#241b15"
          scale={[4, 10, 1]}
          position={[3.5, -2, -4]}
          rotation={[0, -Math.PI / 4, 0]}
        />
      </Environment>
    </>
  );
}
