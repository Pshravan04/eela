export type ProductCategory =
  | "Earrings"
  | "Necklaces"
  | "Rings"
  | "Bracelets"
  | "Hand Accessories"
  | "Jewellery Sets";

export type ProductMaterial =
  | "18k Gold Vermeil"
  | "22k Gold Plated Brass"
  | "925 Sterling Silver"
  | "Freshwater Pearl & Gold"
  | "18k Rose Gold Vermeil";

export interface ProductVariant {
  name: string;
  finish: string;
  swatchHex: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  collection: string;
  description: string;
  editorialNote: string;
  material: ProductMaterial;
  variants: ProductVariant[];
  images: string[];
  inStock: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isEveryday?: boolean;
  isStatement?: boolean;
  isGift?: boolean;
  specifications: {
    dimensions: string;
    weight: string;
    claspOrFit: string;
    finish: string;
  };
  careInstructions: string[];
  isSampleData: true;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  variantName: string;
  quantity: number;
}

export interface OrderSummary {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  shipping: number;
  total: number;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pinCode: string;
  };
  paymentMethod: "razorpay_upi_cards" | "dev_preview";
  isDevelopmentOrder: true;
}
