import type { Collection, ProductCategory } from "@/types";

export interface CategoryTile {
  name: ProductCategory;
  slug: string;
  tagline: string;
  image: string;
}

export const CATEGORY_TILES: CategoryTile[] = [
  {
    name: "Earrings",
    slug: "earrings",
    tagline: "Sculpted hoops, drops & everyday huggies",
    image: "/images/categories/cat-earrings.jpg",
  },
  {
    name: "Necklaces",
    slug: "necklaces",
    tagline: "Collarbones framed in fluid gold",
    image: "/images/categories/cat-necklaces.jpg",
  },
  {
    name: "Bracelets",
    slug: "bracelets",
    tagline: "Architectural cuffs & stackable bangles",
    image: "/images/categories/cat-bracelets.jpg",
  },
  {
    name: "Rings",
    slug: "rings",
    tagline: "Modern signets & delicate stacking bands",
    image: "/images/categories/cat-rings.jpg",
  },
  {
    name: "Hand Accessories",
    slug: "hand-accessories",
    tagline: "Graceful hand chains & midi silhouettes",
    image: "/images/categories/cat-hand-accessories.jpg",
  },
];

export const COLLECTIONS: Collection[] = [
  {
    id: "col-everyday",
    slug: "everyday-sculpt",
    title: "Everyday Sculpt",
    subtitle: "Weightless forms for daily ritual",
    description:
      "Clean curves, warm finishes, and effortless silhouettes designed to live on your skin from morning coffee to late evening.",
    image: "/images/products/solene-hoops.jpg",
    productCount: 6,
  },
  {
    id: "col-lumiere",
    slug: "lumiere-edit",
    title: "Lumière Edit",
    subtitle: "Light-catching fluidity",
    description:
      "Liquid herringbone chains, domed medallions, and delicate hand chains that echo golden-hour warmth.",
    image: "/images/campaign/editorial-campaign.jpg",
    productCount: 5,
  },
  {
    id: "col-statement",
    slug: "statement-edit",
    title: "Statement Edit",
    subtitle: "Quiet drama, architectural poise",
    description:
      "Molten textures, sculptural chokers, and bold bangle stacks crafted for moments that deserve to be remembered.",
    image: "/images/products/amara-statement.jpg",
    productCount: 6,
  },
  {
    id: "col-pearl",
    slug: "pearl-reverie",
    title: "Pearl Reverie",
    subtitle: "Organic lustre meets modern gold",
    description:
      "Freshwater baroque pearls paired with minimal 18k gold vermeil clasps for contemporary romance.",
    image: "/images/products/isadora-pearl.jpg",
    productCount: 2,
  },
  {
    id: "col-gifts",
    slug: "gift-collections",
    title: "Gift Collections",
    subtitle: "Thoughtful keepsakes, beautifully boxed",
    description:
      "Curated sets presented in signature warm ivory linen boxes—ready to celebrate milestones big and small.",
    image: "/images/products/reva-gift-edit.jpg",
    productCount: 2,
  },
];

export const SHOP_THE_LOOK_HOTSPOTS = [
  {
    id: "hs-1",
    x: 56,
    y: 28,
    productSlug: "the-solene-hoops",
    label: "The Solène Hoops",
  },
  {
    id: "hs-2",
    x: 49,
    y: 48,
    productSlug: "lumiere-necklace",
    label: "Lumière Necklace",
  },
  {
    id: "hs-3",
    x: 34,
    y: 67,
    productSlug: "elara-bracelet",
    label: "Elara Bracelet",
  },
  {
    id: "hs-4",
    x: 64,
    y: 74,
    productSlug: "celeste-ring",
    label: "Celeste Ring",
  },
];
