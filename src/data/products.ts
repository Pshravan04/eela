import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "eela-ear-01",
    name: "The Solène Hoops",
    slug: "the-solene-hoops",
    price: 1499,
    originalPrice: 1899,
    category: "Earrings",
    collection: "Everyday Sculpt",
    description:
      "Architectural yet weightless, The Solène Hoops curve softly around the lobe with a mirror-polished finish that catches warm afternoon light.",
    editorialNote:
      "Designed to anchor a crisp white shirt or an evening silk slip with equal ease.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "Brushed Champagne", finish: "Satin Matte", swatchHex: "#B69A6A", inStock: true },
    ],
    images: [
      "/images/products/solene-hoops.jpg",
      "/images/campaign/hero-campaign.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isEveryday: true,
    specifications: {
      dimensions: "22 mm outer diameter × 4.5 mm profile",
      weight: "4.2 g per pair",
      claspOrFit: "Custom hinge-snap post closure",
      finish: "18k gold vermeil over recycled brass core",
    },
    careInstructions: [
      "Store in your EELA soft suede pouch away from direct moisture.",
      "Apply fragrance and skincare before putting on your jewellery.",
      "Buff gently with the provided dry microfibre cloth after wear.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-nec-01",
    name: "Aurora Pendant",
    slug: "aurora-pendant",
    price: 2199,
    category: "Necklaces",
    collection: "Lumière Edit",
    description:
      "A softly hammered oval medallion suspended from a fluid cable chain. Subtle, luminous, and endlessly layerable.",
    editorialNote:
      "The signature piece for quiet mornings and golden-hour dinners.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "High Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "Rose Gold Vermeil", finish: "Soft Sheen", swatchHex: "#C9A58B", inStock: true },
    ],
    images: [
      "/images/products/aurora-pendant.jpg",
      "/images/campaign/editorial-intro.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isEveryday: true,
    specifications: {
      dimensions: "42 cm chain + 5 cm extender; 16 mm pendant",
      weight: "6.8 g",
      claspOrFit: "Adjustable lobster clasp",
      finish: "18k gold vermeil with protective anti-tarnish seal",
    },
    careInstructions: [
      "Unclasp before sleeping or swimming to preserve chain tension.",
      "Keep dry and store flat to avoid kinking.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-bra-01",
    name: "Elara Bracelet",
    slug: "elara-bracelet",
    price: 1799,
    category: "Bracelets",
    collection: "Everyday Sculpt",
    description:
      "A fluid open cuff sculpted to contour naturally to the wrist, finished with tapered, rounded terminals for effortless comfort.",
    editorialNote:
      "Worn solo for clean minimalism or stacked alongside a fine watch.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Warm Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "Muted Gold", finish: "Brushed Satin", swatchHex: "#B69A6A", inStock: true },
    ],
    images: [
      "/images/products/elara-bracelet.jpg",
      "/images/categories/cat-bracelets.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isEveryday: true,
    specifications: {
      dimensions: "58 mm inner diameter (gently adjustable)",
      weight: "14.5 g",
      claspOrFit: "Open slip-on cuff",
      finish: "22k gold plated over hypoallergenic brass",
    },
    careInstructions: [
      "Avoid bending repeatedly; adjust once to your wrist silhouette.",
      "Wipe with a dry cloth after exposure to humidity.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-nec-02",
    name: "Lumière Necklace",
    slug: "lumiere-necklace",
    price: 2499,
    originalPrice: 2899,
    category: "Necklaces",
    collection: "Lumière Edit",
    description:
      "A liquid-like herringbone collar that drapes seamlessly along the collarbone, catching light with every movement.",
    editorialNote:
      "Our most photographed silhouette for understated evening glamour.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Liquid Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/lumiere-necklace.jpg",
      "/images/campaign/editorial-campaign.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isStatement: true,
    specifications: {
      dimensions: "40 cm length × 4 mm width",
      weight: "11.2 g",
      claspOrFit: "Flush box clasp with safety latch",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Always store flat in its dedicated EELA box; never fold.",
      "Avoid direct perfume contact on the flat links.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-rin-01",
    name: "Celeste Ring",
    slug: "celeste-ring",
    price: 1299,
    category: "Rings",
    collection: "Everyday Sculpt",
    description:
      "A softly domed signet-inspired silhouette with balanced proportions, offering quiet presence on the index or ring finger.",
    editorialNote:
      "A modern heirloom designed to be worn every single day.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Size 6 (IN 12)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 7 (IN 14)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 8 (IN 16)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/celeste-ring.jpg",
      "/images/categories/cat-rings.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    isEveryday: true,
    specifications: {
      dimensions: "6 mm top dome tapering to 2.2 mm band",
      weight: "4.8 g",
      claspOrFit: "Comfort-fit interior band",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Remove when washing hands with harsh soaps or sanitisers.",
      "Store separately to prevent surface micro-scratches.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-ear-02",
    name: "Amara Statement Earrings",
    slug: "amara-statement-earrings",
    price: 1899,
    category: "Earrings",
    collection: "Statement Edit",
    description:
      "Organic, molten-textured drop earrings that frame the jawline with effortless warmth and sculptural poise.",
    editorialNote:
      "Created for moments that call for quiet drama without excess weight.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Molten Gold", finish: "Organic Satin", swatchHex: "#B69A6A", inStock: true },
    ],
    images: [
      "/images/products/amara-statement.jpg",
      "/images/campaign/shop-the-look.jpg",
    ],
    inStock: true,
    isFeatured: true,
    isStatement: true,
    isNewArrival: true,
    specifications: {
      dimensions: "38 mm drop × 18 mm width",
      weight: "7.4 g per pair",
      claspOrFit: "Hypoallergenic titanium post with comfort disc",
      finish: "Hand-textured 22k gold plating",
    },
    careInstructions: [
      "Wipe posts gently after wear and store upright in your pouch.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-ear-03",
    name: "Célia Pearl Drops",
    slug: "celia-pearl-drops",
    price: 1699,
    category: "Earrings",
    collection: "Pearl Reverie",
    description:
      "Luminous baroque freshwater pearls suspended from minimalist gold huggie hoops—classic romance distilled to its purest form.",
    editorialNote:
      "Each pearl carries its own organic contour, making every pair subtly individual.",
    material: "Freshwater Pearl & Gold",
    variants: [
      { name: "Ivory Pearl & Gold", finish: "Natural Lustre", swatchHex: "#F0EDE5", inStock: true },
    ],
    images: [
      "/images/products/celia-pearl-drops.jpg",
      "/images/categories/cat-earrings.jpg",
    ],
    inStock: true,
    isNewArrival: true,
    isGift: true,
    specifications: {
      dimensions: "26 mm total drop; 10 mm freshwater pearl",
      weight: "5.1 g per pair",
      claspOrFit: "Detachable pearl charm on hinged hoop",
      finish: "18k gold vermeil & natural freshwater pearl",
    },
    careInstructions: [
      "Pearls are organic: keep away from cosmetics, hairspray, and ultrasonic cleaners.",
      "Wipe softly with a damp cotton cloth when needed.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-ear-04",
    name: "Véra Micro Huggies",
    slug: "vera-micro-huggies",
    price: 1199,
    category: "Earrings",
    collection: "Everyday Sculpt",
    description:
      "Petite everyday huggies designed for first or second piercings, offering a snug, seamless embrace around the ear.",
    editorialNote:
      "So light you forget they are on, yet polished enough to notice.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "925 Sterling Silver", finish: "Rhodium Polish", swatchHex: "#D4D4D2", inStock: true },
    ],
    images: [
      "/images/products/vera-huggies.jpg",
      "/images/campaign/hero-campaign.jpg",
    ],
    inStock: true,
    isEveryday: true,
    isBestseller: true,
    specifications: {
      dimensions: "12 mm outer diameter",
      weight: "2.1 g per pair",
      claspOrFit: "Click-lock hinged hoop",
      finish: "18k gold vermeil or 925 sterling silver",
    },
    careInstructions: [
      "Clean gently with warm water and dry thoroughly before storing.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-ear-05",
    name: "Noémi Ear Cuff Duo",
    slug: "noemi-ear-cuff-duo",
    price: 1349,
    category: "Earrings",
    collection: "Statement Edit",
    description:
      "A sculptural double-band ear cuff paired with a minimalist stud—no extra piercing required for an effortless stacked look.",
    editorialNote:
      "Adds instant architectural edge to swept-back hair.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm Gold", finish: "High Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/noemi-ear-cuff.jpg",
      "/images/categories/cat-earrings.jpg",
    ],
    inStock: true,
    isNewArrival: true,
    specifications: {
      dimensions: "11 mm cuff diameter; 4 mm stud",
      weight: "3.0 g set",
      claspOrFit: "Slip-on ear cuff + butterfly post stud",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Slide onto the thinnest part of the upper ear and gently position.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-nec-03",
    name: "Sienna Layered Chain",
    slug: "sienna-layered-chain",
    price: 2299,
    category: "Necklaces",
    collection: "Everyday Sculpt",
    description:
      "Two pre-balanced fine chains joined at a single clasp—a delicate box chain paired with a subtle paperclip silhouette.",
    editorialNote:
      "Effortless layering without tangling.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/sienna-layered.jpg",
      "/images/categories/cat-necklaces.jpg",
    ],
    inStock: true,
    isEveryday: true,
    isBestseller: true,
    specifications: {
      dimensions: "38 cm & 44 cm dual strands + 5 cm extender",
      weight: "7.5 g",
      claspOrFit: "Single anti-tangle clasp",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Fasten the clasp before placing in your travel pouch.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-nec-04",
    name: "Lyra Sculpted Choker",
    slug: "lyra-sculpted-choker",
    price: 2599,
    category: "Necklaces",
    collection: "Statement Edit",
    description:
      "A sleek, collarbone-skimming torque choker with fluid organic curves that frame open necklines with quiet authority.",
    editorialNote:
      "Designed to sit lightly on bare skin or over fine knitwear.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Warm Gold", finish: "Satin Polish", swatchHex: "#B69A6A", inStock: true },
    ],
    images: [
      "/images/products/lyra-choker.jpg",
      "/images/campaign/editorial-campaign.jpg",
    ],
    inStock: true,
    isStatement: true,
    isNewArrival: true,
    specifications: {
      dimensions: "130 mm inner collar width (open rear)",
      weight: "22.0 g",
      claspOrFit: "Flexible rear opening",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Store in its custom rigid box to maintain the sculptural curve.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-nec-05",
    name: "Isadora Pearl Strand",
    slug: "isadora-pearl-strand",
    price: 2799,
    category: "Necklaces",
    collection: "Pearl Reverie",
    description:
      "Hand-knotted freshwater pearls finished with an asymmetric T-bar gold clasp meant to be worn forward or at the nape.",
    editorialNote:
      "Reimagines the classic pearl strand for a modern wardrobe.",
    material: "Freshwater Pearl & Gold",
    variants: [
      { name: "Ivory Pearl & Gold", finish: "Natural Lustre", swatchHex: "#F0EDE5", inStock: true },
    ],
    images: [
      "/images/products/isadora-pearl.jpg",
      "/images/campaign/look-detail.jpg",
    ],
    inStock: true,
    isStatement: true,
    isGift: true,
    specifications: {
      dimensions: "43 cm strand; 6–7 mm pearls",
      weight: "24.5 g",
      claspOrFit: "18k gold vermeil T-bar toggle",
      finish: "Silk-knotted freshwater pearls",
    },
    careInstructions: [
      "Lay flat when storing; never hang pearl strands.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-rin-02",
    name: "Mira Stacking Rings",
    slug: "mira-stacking-rings",
    price: 1599,
    category: "Rings",
    collection: "Everyday Sculpt",
    description:
      "A trio of ultra-fine bands—one smooth, one softly braided, and one faceted—crafted to wear stacked or across multiple fingers.",
    editorialNote:
      "Three textures, endless personal combinations.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Size 6 (IN 12)", finish: "Mixed Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 7 (IN 14)", finish: "Mixed Polish", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 8 (IN 16)", finish: "Mixed Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/mira-rings.jpg",
      "/images/categories/cat-rings.jpg",
    ],
    inStock: true,
    isEveryday: true,
    isBestseller: true,
    specifications: {
      dimensions: "1.2 mm – 1.8 mm band widths (set of 3)",
      weight: "3.9 g total",
      claspOrFit: "True-to-size stacking fit",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Dry thoroughly if worn while washing hands.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-rin-03",
    name: "Serena Solitaire Ring",
    slug: "serena-solitaire-ring",
    price: 1899,
    category: "Rings",
    collection: "Lumière Edit",
    description:
      "A refined bezel-set cubic zirconia solitaire set in a sleek gold band, catching subtle light with understated grace.",
    editorialNote:
      "Quiet brilliance designed for everyday wear.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Size 6 (IN 12)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 7 (IN 14)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/serena-diamond-ring.jpg",
      "/images/categories/cat-rings.jpg",
    ],
    inStock: true,
    isNewArrival: true,
    isGift: true,
    specifications: {
      dimensions: "5 mm bezel stone on 2 mm band",
      weight: "3.2 g",
      claspOrFit: "Low-profile bezel setting",
      finish: "18k gold vermeil & AAA cubic zirconia",
    },
    careInstructions: [
      "Clean stone gently with a soft brush and warm water.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-rin-04",
    name: "Aria Band Quartet",
    slug: "aria-band-quartet",
    price: 1999,
    category: "Rings",
    collection: "Statement Edit",
    description:
      "Four graduated architectural bands with mirror-finished edges that create a bold, cohesive silhouette on the hand.",
    editorialNote:
      "Wear all four on one hand or distribute across both.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Size 7 (IN 14)", finish: "Mirror Gold", swatchHex: "#D6C1A0", inStock: true },
      { name: "Size 8 (IN 16)", finish: "Mirror Gold", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/aria-band-set.jpg",
      "/images/categories/cat-rings.jpg",
    ],
    inStock: true,
    isStatement: true,
    specifications: {
      dimensions: "2 mm to 4 mm band widths (set of 4)",
      weight: "9.4 g total",
      claspOrFit: "Standard ring sizing",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Store in separate pouch compartments to preserve mirror polish.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-bra-02",
    name: "Tahlia Sculpted Bangles",
    slug: "tahlia-sculpted-bangles",
    price: 2399,
    category: "Bracelets",
    collection: "Statement Edit",
    description:
      "A pair of softly undulating gold bangles inspired by sunlit sand dunes, producing a delicate chime when stacked.",
    editorialNote:
      "Modernises heirloom Indian bangle silhouettes for daily styling.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "2.4 (S/M)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
      { name: "2.6 (M/L)", finish: "Warm Gold", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/tahlia-bangles.jpg",
      "/images/categories/cat-bracelets.jpg",
    ],
    inStock: true,
    isStatement: true,
    isBestseller: true,
    specifications: {
      dimensions: "Set of 2; 60 mm or 64 mm inner diameter",
      weight: "26.0 g pair",
      claspOrFit: "Slip-on oval bangle",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Wipe with a soft cloth after wear; store in individual sleeves.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-bra-03",
    name: "Tara Heritage Cuff",
    slug: "tara-heritage-cuff",
    price: 2149,
    category: "Bracelets",
    collection: "Lumière Edit",
    description:
      "A refined textured cuff with subtle fluted grooves that catch candlelight, bridging heritage warmth with contemporary minimalism.",
    editorialNote:
      "Equally striking over bare skin or a tailored cuff.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Warm Gold", finish: "Fluted Satin", swatchHex: "#B69A6A", inStock: true },
    ],
    images: [
      "/images/products/tara-bangle-set.jpg",
      "/images/categories/cat-bracelets.jpg",
    ],
    inStock: true,
    isNewArrival: true,
    specifications: {
      dimensions: "14 mm cuff width; 58 mm diameter",
      weight: "19.5 g",
      claspOrFit: "Open rear cuff",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Store in your EELA pouch away from moisture.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-han-01",
    name: "Zoya Hand Chain",
    slug: "zoya-hand-chain",
    price: 1649,
    category: "Hand Accessories",
    collection: "Lumière Edit",
    description:
      "A whisper-fine gold chain draping gracefully from wrist to middle finger, reimagining the classic haath phool with modern restraint.",
    editorialNote:
      "Designed to move like a second skin across the back of the hand.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/zoya-hand-chain.jpg",
      "/images/categories/cat-hand-accessories.jpg",
    ],
    inStock: true,
    isNewArrival: true,
    isStatement: true,
    specifications: {
      dimensions: "16 cm wrist + 3 cm extender; adjustable finger loop",
      weight: "3.8 g",
      claspOrFit: "Lobster clasp at wrist",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Unfasten carefully before removing rings or sleeves.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-han-02",
    name: "Kavya Ring & Cuff Harness",
    slug: "kavya-ring-cuff-harness",
    price: 1849,
    category: "Hand Accessories",
    collection: "Statement Edit",
    description:
      "A sculptural minimalist wrist cuff linked to an open midi band by a delicate fluid snake chain.",
    editorialNote:
      "An architectural statement for festive evenings and intimate celebrations.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Warm Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/categories/cat-hand-accessories.jpg",
      "/images/products/zoya-hand-chain.jpg",
    ],
    inStock: true,
    isStatement: true,
    specifications: {
      dimensions: "Adjustable wrist cuff & open midi ring",
      weight: "8.2 g",
      claspOrFit: "Slip-on cuff and open ring",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Store flat so the linking chain remains untangled.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-set-01",
    name: "Naira Occasion Edit",
    slug: "naira-occasion-edit",
    price: 3899,
    originalPrice: 4499,
    category: "Jewellery Sets",
    collection: "Gift Collections",
    description:
      "A curated pairing of sculptural drop earrings and a collarbone-skimming medallion necklace, presented in an ivory keepsake box.",
    editorialNote:
      "Thoughtfully paired for weddings, celebrations, and meaningful gifting.",
    material: "22k Gold Plated Brass",
    variants: [
      { name: "Warm Gold", finish: "Satin & Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/naira-set.jpg",
      "/images/campaign/storytelling-craft.jpg",
    ],
    inStock: true,
    isGift: true,
    isStatement: true,
    specifications: {
      dimensions: "42 cm necklace + 32 mm drop earrings",
      weight: "21.0 g combined",
      claspOrFit: "Lobster clasp + post-back earrings",
      finish: "22k gold plated brass",
    },
    careInstructions: [
      "Keep both pieces in their individual suede compartments inside the gift box.",
    ],
    isSampleData: true,
  },
  {
    id: "eela-set-02",
    name: "Reva Everyday Gift Set",
    slug: "reva-everyday-gift-set",
    price: 2999,
    originalPrice: 3399,
    category: "Jewellery Sets",
    collection: "Gift Collections",
    description:
      "Two daily essentials—our signature petite huggies and a fine pendant necklace—wrapped in EELA's linen-textured gift presentation.",
    editorialNote:
      "Made to be remembered, whether gifted to someone dear or kept for yourself.",
    material: "18k Gold Vermeil",
    variants: [
      { name: "Warm 18k Gold", finish: "Mirror Polish", swatchHex: "#D6C1A0", inStock: true },
    ],
    images: [
      "/images/products/reva-gift-edit.jpg",
      "/images/campaign/editorial-intro.jpg",
    ],
    inStock: true,
    isGift: true,
    isEveryday: true,
    isBestseller: true,
    specifications: {
      dimensions: "42 cm pendant necklace + 14 mm huggie hoops",
      weight: "9.8 g combined",
      claspOrFit: "Lobster clasp + click-lock hoops",
      finish: "18k gold vermeil",
    },
    careInstructions: [
      "Store inside the included travel pouch when on the move.",
    ],
    isSampleData: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.collection === product.collection)
  ).slice(0, limit);
}
