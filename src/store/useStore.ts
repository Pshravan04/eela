"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, OrderSummary } from "@/types";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  VALID_DISCOUNT_CODES,
} from "@/lib/format";
import { playAddToBagSound, playDrawerSound, playWishlistSound } from "@/lib/sound";

export type ExperiencePhase =
  | "loading"
  | "intro"
  | "hero-reveal"
  | "interactive"
  | "fallback";

export interface BagConfirmation {
  id: string;
  name: string;
}

interface EelaStoreState {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  discountCode: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  soundEnabled: boolean;
  experiencePhase: ExperiencePhase;
  lastAddedItem: CartItem | null;
  lastOrder: OrderSummary | null;
  bagConfirmation: BagConfirmation | null;

  addToCart: (
    item: Omit<CartItem, "quantity">,
    quantity?: number,
    options?: { openDrawer?: boolean; silent?: boolean }
  ) => boolean;
  showBagConfirmation: (name: string) => void;
  clearBagConfirmation: () => void;
  removeFromCart: (productId: string, variantName: string) => void;
  updateQuantity: (productId: string, variantName: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;
  toggleSound: () => void;

  applyDiscountCode: (code: string) => { valid: boolean; message: string };
  clearDiscountCode: () => void;

  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setExperiencePhase: (phase: ExperiencePhase) => void;
  setLastOrder: (order: OrderSummary) => void;

  getCartCount: () => number;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getShippingFee: () => number;
  getGrandTotal: () => number;
}

export const useEelaStore = create<EelaStoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      recentlyViewed: [],
      discountCode: "",
      isCartOpen: false,
      isSearchOpen: false,
      soundEnabled: false,
      experiencePhase: "loading",
      lastAddedItem: null,
      lastOrder: null,
      bagConfirmation: null,

      addToCart: (item, quantity = 1, options) => {
        if (!item.productId || quantity <= 0) return false;
        const openDrawer = options?.openDrawer ?? true;
        const silent = options?.silent ?? false;
        if (!silent && get().soundEnabled) {
          playAddToBagSound();
        }
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (c) => c.productId === item.productId && c.variantName === item.variantName
          );
          let nextCart: CartItem[];
          if (existingIndex > -1) {
            nextCart = state.cart.map((c, idx) =>
              idx === existingIndex ? { ...c, quantity: c.quantity + quantity } : c
            );
          } else {
            nextCart = [...state.cart, { ...item, quantity }];
          }
          return {
            cart: nextCart,
            isCartOpen: openDrawer ? true : state.isCartOpen,
            lastAddedItem: { ...item, quantity },
          };
        });
        return true;
      },

      showBagConfirmation: (name) => {
        const id = `${Date.now()}`;
        set({ bagConfirmation: { id, name } });
        setTimeout(() => {
          if (get().bagConfirmation?.id === id) {
            set({ bagConfirmation: null });
          }
        }, 2800);
      },

      clearBagConfirmation: () => set({ bagConfirmation: null }),

      removeFromCart: (productId, variantName) => {
        set((state) => ({
          cart: state.cart.filter(
            (c) => !(c.productId === productId && c.variantName === variantName)
          ),
        }));
      },

      updateQuantity: (productId, variantName, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, variantName);
          return;
        }
        set((state) => ({
          cart: state.cart.map((c) =>
            c.productId === productId && c.variantName === variantName
              ? { ...c, quantity: Math.min(quantity, 10) }
              : c
          ),
        }));
      },

      clearCart: () => set({ cart: [], discountCode: "" }),

      toggleWishlist: (productId) => {
        if (get().soundEnabled) {
          playWishlistSound();
        }
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        });
      },

      addRecentlyViewed: (productId) => {
        set((state) => {
          const filtered = state.recentlyViewed.filter((id) => id !== productId);
          return {
            recentlyViewed: [productId, ...filtered].slice(0, 8),
          };
        });
      },

      applyDiscountCode: (code) => {
        const normalized = code.trim().toUpperCase();
        if (!normalized) {
          set({ discountCode: "" });
          return { valid: false, message: "Please enter a privilege code." };
        }
        const match = VALID_DISCOUNT_CODES[normalized];
        if (!match) {
          return {
            valid: false,
            message: "Code not recognised. Try EELA10 for 10% off your edit.",
          };
        }
        set({ discountCode: normalized });
        return { valid: true, message: `${match.label} applied.` };
      },

      clearDiscountCode: () => set({ discountCode: "" }),

      setCartOpen: (open) => {
        if (get().soundEnabled) playDrawerSound(open);
        set({ isCartOpen: open });
      },
      setSearchOpen: (open) => {
        if (get().soundEnabled) playDrawerSound(open);
        set({ isSearchOpen: open });
      },
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      setExperiencePhase: (phase) => set({ experiencePhase: phase }),
      setLastOrder: (order) => set({ lastOrder: order }),

      getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () =>
        get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      getDiscountAmount: () => {
        const subtotal = get().getSubtotal();
        const code = get().discountCode;
        const rule = VALID_DISCOUNT_CODES[code];
        return rule ? Math.round(subtotal * rule.rate) : 0;
      },
      getShippingFee: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        const afterDiscount = subtotal - get().getDiscountAmount();
        return afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
      },
      getGrandTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscountAmount();
        const shipping = get().getShippingFee();
        return Math.max(0, subtotal - discount + shipping);
      },
    }),
    {
      name: "eela-luxury-store-v1",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        discountCode: state.discountCode,
        lastOrder: state.lastOrder,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
