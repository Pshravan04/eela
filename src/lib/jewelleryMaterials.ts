import * as THREE from "three";

export type MetalPresetId =
  | "18k-gold"
  | "22k-gold"
  | "silver"
  | "oxidised-silver"
  | "rose-gold";

export type GemstonePresetId =
  | "diamond"
  | "cubic-zirconia"
  | "sapphire"
  | "emerald"
  | "ruby"
  | "pearl";

export interface MetalPresetConfig {
  id: MetalPresetId;
  label: string;
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  envMapIntensity: number;
}

export interface GemstonePresetConfig {
  id: GemstonePresetId;
  label: string;
  color: string;
  attenuationColor?: string;
  metalness: number;
  roughness: number;
  transmission: number;
  ior: number;
  thickness: number;
  iridescence?: number;
  clearcoat: number;
  envMapIntensity: number;
  flatShading: boolean;
}

export const METAL_PRESETS: Record<MetalPresetId, MetalPresetConfig> = {
  "18k-gold": {
    id: "18k-gold",
    label: "18K Champagne Gold",
    color: "#E3C387",
    metalness: 0.96,
    roughness: 0.09,
    clearcoat: 0.4,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.6,
  },
  "22k-gold": {
    id: "22k-gold",
    label: "22K Rich Gold",
    color: "#E7BE5D",
    metalness: 0.97,
    roughness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.7,
  },
  silver: {
    id: "silver",
    label: "925 Sterling Silver",
    color: "#ECEEF0",
    metalness: 0.97,
    roughness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.7,
  },
  "oxidised-silver": {
    id: "oxidised-silver",
    label: "Oxidised Antique Silver",
    color: "#3A3735",
    metalness: 0.86,
    roughness: 0.38,
    clearcoat: 0.15,
    clearcoatRoughness: 0.25,
    envMapIntensity: 1.3,
  },
  "rose-gold": {
    id: "rose-gold",
    label: "18K Rose Gold",
    color: "#DDA792",
    metalness: 0.95,
    roughness: 0.09,
    clearcoat: 0.4,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.55,
  },
};

export const GEMSTONE_PRESETS: Record<GemstonePresetId, GemstonePresetConfig> =
  {
    diamond: {
      id: "diamond",
      label: "Brilliant Diamond",
      color: "#FFFFFF",
      metalness: 0.02,
      roughness: 0.015,
      transmission: 0.94,
      ior: 2.417,
      thickness: 0.9,
      iridescence: 0.35,
      clearcoat: 1,
      envMapIntensity: 3.2,
      flatShading: true,
    },
    "cubic-zirconia": {
      id: "cubic-zirconia",
      label: "AAA Cubic Zirconia",
      color: "#FCFCFF",
      metalness: 0.02,
      roughness: 0.02,
      transmission: 0.92,
      ior: 2.15,
      thickness: 0.8,
      iridescence: 0.3,
      clearcoat: 1,
      envMapIntensity: 2.8,
      flatShading: true,
    },
    sapphire: {
      id: "sapphire",
      label: "Deep Blue Sapphire",
      color: "#155794",
      attenuationColor: "#0A2E54",
      metalness: 0.04,
      roughness: 0.03,
      transmission: 0.82,
      ior: 1.77,
      thickness: 0.7,
      clearcoat: 1,
      envMapIntensity: 2.6,
      flatShading: true,
    },
    emerald: {
      id: "emerald",
      label: "Emerald",
      color: "#1B6B46",
      attenuationColor: "#0B3B24",
      metalness: 0.04,
      roughness: 0.04,
      transmission: 0.78,
      ior: 1.58,
      thickness: 0.65,
      clearcoat: 1,
      envMapIntensity: 2.4,
      flatShading: true,
    },
    ruby: {
      id: "ruby",
      label: "Ruby",
      color: "#9B1B30",
      attenuationColor: "#540B18",
      metalness: 0.04,
      roughness: 0.03,
      transmission: 0.8,
      ior: 1.77,
      thickness: 0.65,
      clearcoat: 1,
      envMapIntensity: 2.5,
      flatShading: true,
    },
    pearl: {
      id: "pearl",
      label: "Freshwater Pearl",
      color: "#FCF9F2",
      metalness: 0.02,
      roughness: 0.08,
      transmission: 0,
      ior: 1.53,
      thickness: 0,
      iridescence: 0.68,
      clearcoat: 1,
      envMapIntensity: 1.35,
      flatShading: false,
    },
  };

export function createMetalMaterial(
  presetId: MetalPresetId
): THREE.MeshPhysicalMaterial {
  const p = METAL_PRESETS[presetId];
  return new THREE.MeshPhysicalMaterial({
    color: p.color,
    metalness: p.metalness,
    roughness: p.roughness,
    clearcoat: p.clearcoat,
    clearcoatRoughness: p.clearcoatRoughness,
    envMapIntensity: p.envMapIntensity,
  });
}

export function createGemstoneMaterial(
  presetId: GemstonePresetId
): THREE.MeshPhysicalMaterial {
  const p = GEMSTONE_PRESETS[presetId];
  return new THREE.MeshPhysicalMaterial({
    color: p.color,
    metalness: p.metalness,
    roughness: p.roughness,
    transmission: p.transmission,
    ior: p.ior,
    thickness: p.thickness,
    attenuationColor: p.attenuationColor
      ? new THREE.Color(p.attenuationColor)
      : undefined,
    attenuationDistance: p.attenuationColor ? 0.6 : undefined,
    iridescence: p.iridescence ?? 0,
    clearcoat: p.clearcoat,
    envMapIntensity: p.envMapIntensity,
    flatShading: p.flatShading,
  });
}
