"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import {
  createGemstoneMaterial,
  createMetalMaterial,
  type GemstonePresetId,
  type MetalPresetId,
} from "@/lib/jewelleryMaterials";
import type { CategoryAnimationPreset } from "@/data/heroShowcase";

interface GLBJewelModelProps {
  glbPath: string;
  metalFinish: MetalPresetId;
  gemstoneInfo: GemstonePresetId;
  animationPreset: CategoryAnimationPreset;
  hovered: boolean;
}

/**
 * Reusable GLB/GLTF jewellery model loader with Box3 normalization,
 * PBR Material Engine overrides, and category-specific subtle motion.
 */
export function GLBJewelModel({
  glbPath,
  metalFinish,
  gemstoneInfo,
  animationPreset,
  hovered,
}: GLBJewelModelProps) {
  const { scene } = useGLTF(glbPath);
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const metalMat = useMemo(() => createMetalMaterial(metalFinish), [metalFinish]);
  const gemMat = useMemo(
    () => createGemstoneMaterial(gemstoneInfo),
    [gemstoneInfo]
  );

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        const name = (child.name || "").toLowerCase();
        if (
          name.includes("gem") ||
          name.includes("diamond") ||
          name.includes("stone") ||
          name.includes("pearl")
        ) {
          child.material = gemMat;
        } else if (!child.material) {
          child.material = metalMat;
        }
      }
    });

    // Normalize bounding box to fit standard studio stage (~2.2 units max dim)
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.15 / maxDim;
    clone.position.sub(center);
    clone.scale.setScalar(scale);

    return clone;
  }, [scene, metalMat, gemMat]);

  useEffect(() => {
    return () => {
      metalMat.dispose();
      gemMat.dispose();
    };
  }, [metalMat, gemMat]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    timeRef.current += delta;
    const t = timeRef.current;

    const targetRotX = state.pointer.y * 0.12;
    let targetRotY = state.pointer.x * 0.2;
    let targetRotZ = -state.pointer.x * 0.06;
    let targetY = Math.sin(t * 1.2) * 0.035;

    if (animationPreset === "jhumka" || animationPreset === "earrings") {
      // Gentle suspended hanging sway
      targetRotZ += Math.sin(t * 1.1) * 0.03;
      targetRotY += Math.sin(t * 0.6) * 0.06;
    } else if (animationPreset === "necklace") {
      targetY = Math.sin(t * 0.9) * 0.025;
      targetRotY += Math.sin(t * 0.4) * 0.05;
    } else if (animationPreset === "bracelet") {
      targetRotY += Math.sin(t * 0.5) * 0.12;
    }

    const targetScale = hovered ? 1.04 : 1.0;
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, 0.06);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, 0.06);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotY, 0.06);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, targetRotZ, 0.06);
    const s = THREE.MathUtils.lerp(g.scale.x, targetScale, 0.07);
    g.scale.setScalar(s);
  });

  return (
    <group ref={groupRef}>
      <primitive object={normalizedScene} />
    </group>
  );
}
