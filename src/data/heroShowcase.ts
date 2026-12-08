import type { GemstonePresetId, MetalPresetId } from "@/lib/jewelleryMaterials";

export type CategoryAnimationPreset =
  | "ring"
  | "jhumka"
  | "necklace"
  | "bracelet"
  | "earrings";

export type CameraPresetId = "full" | "three-quarter" | "macro";

export interface HeroJewelAssetConfig {
  id: string;
  productId: string;
  label: string;
  category: string;
  eyebrow: string;
  name: string;
  price: string;
  href: string;
  materialLabel: string;
  metalFinish: MetalPresetId;
  gemstoneInfo: GemstonePresetId;
  description: string;
  /** Path to Blender-authored GLB asset under /public/models/ */
  glbPath: string;
  /**
   * Quality-control flag: only true when a verified, production-grade 3D model
   * (procedural or Blender GLB) exists. Otherwise falls back to studio photography.
   */
  hasVerified3DModel: boolean;
  isProceduralRing?: boolean;
  posterImage: string;
  posterTreatment: "blend-multiply" | "feathered-oval" | "arched-editorial";
  cameraPreset: CameraPresetId;
  idleAnimationPreset: CategoryAnimationPreset;
}

export const HERO_SHOWCASE_ASSETS: HeroJewelAssetConfig[] = [
  {
    id: "ring",
    productId: "eela-rin-03",
    label: "Ring",
    category: "Rings",
    eyebrow: "Signature Piece · Rings",
    name: "Serena Solitaire Ring",
    price: "₹1,899",
    href: "/product/serena-solitaire-ring",
    materialLabel: "18k Gold Vermeil",
    metalFinish: "18k-gold",
    gemstoneInfo: "diamond",
    description:
      "18k gold vermeil comfort-fit band with a four-prong solitaire crown — crafted for quiet everyday brilliance.",
    glbPath: "/models/rings/serena-solitaire.glb",
    hasVerified3DModel: true,
    isProceduralRing: true,
    posterImage: "/images/products/serena-diamond-ring.jpg",
    posterTreatment: "feathered-oval",
    cameraPreset: "three-quarter",
    idleAnimationPreset: "ring",
  },
  {
    id: "jhumka",
    productId: "eela-ear-02",
    label: "Jhumka",
    category: "Earrings",
    eyebrow: "Signature Piece · Silver Jhumkas",
    name: "Kashi Oxidised Silver Jhumka",
    price: "₹1,899",
    href: "/product/amara-statement-earrings",
    materialLabel: "925 Oxidised Sterling Silver",
    metalFinish: "oxidised-silver",
    gemstoneInfo: "pearl",
    description:
      "Handcrafted oxidised sterling silver sunburst stud and filigree dome finished with dangling silver ghungroo drops.",
    glbPath: "/models/earrings/kashi-oxidised-jhumka.glb",
    hasVerified3DModel: true,
    posterImage: "/images/products/amara-statement.jpg",
    posterTreatment: "feathered-oval",
    cameraPreset: "full",
    idleAnimationPreset: "jhumka",
  },
  {
    id: "necklace",
    productId: "eela-nec-01",
    label: "Necklace",
    category: "Necklaces",
    eyebrow: "Signature Piece · Necklaces",
    name: "Noor Sapphire Twist Necklace",
    price: "₹2,199",
    href: "/product/aurora-pendant",
    materialLabel: "925 Sterling Silver & Deep Sapphire",
    metalFinish: "silver",
    gemstoneInfo: "sapphire",
    description:
      "Sculpted sterling silver infinity-twist pendant pavé-accented on a fine cable chain, cradling a pear-cut sapphire.",
    glbPath: "/models/necklaces/eela-gold-necklace.glb",
    hasVerified3DModel: true,
    posterImage: "/images/products/aurora-pendant.jpg",
    posterTreatment: "blend-multiply",
    cameraPreset: "full",
    idleAnimationPreset: "necklace",
  },
  {
    id: "bracelet",
    productId: "eela-bra-01",
    label: "Bracelet",
    category: "Bracelets",
    eyebrow: "Signature Piece · Bracelets",
    name: "Elara Infinity Gold Cuff",
    price: "₹1,799",
    href: "/product/elara-bracelet",
    materialLabel: "18k Gold Vermeil",
    metalFinish: "18k-gold",
    gemstoneInfo: "diamond",
    description:
      "Sleek 18k gold-finished open cuff sculpted with an enduring infinity centerpiece for effortless daily stacking.",
    glbPath: "/models/bracelets/elara-infinity-cuff.glb",
    hasVerified3DModel: true,
    posterImage: "/images/products/elara-bracelet.jpg",
    posterTreatment: "arched-editorial",
    cameraPreset: "three-quarter",
    idleAnimationPreset: "bracelet",
  },
];
