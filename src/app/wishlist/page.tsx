"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { useHydrated } from "@/hooks/useHydrated";

export default function WishlistPage() {
  const mounted = useHydrated();
  const wishlistIds = useEelaStore((s) => s.wishlist);

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="bg-ivory min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="border-b border-border pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Saved Edit
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
              Your Wishlist
            </h1>
          </div>
          {mounted && (
            <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
              {savedProducts.length}{" "}
              {savedProducts.length === 1 ? "Piece" : "Pieces"} Saved
            </p>
          )}
        </div>

        {!mounted ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-cream animate-pulse" />
            ))}
          </div>
        ) : savedProducts.length === 0 ? (
          <div className="py-20 text-center border border-border bg-cream/40 space-y-4">
            <Heart className="w-7 h-7 stroke-[1.3] mx-auto text-espresso/60" />
            <h2 className="font-serif text-3xl text-soft-black font-light">
              No pieces saved yet.
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Tap the heart icon on any piece to curate your personal EELA edit.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase hover:bg-soft-black transition-colors"
            >
              Explore Jewellery <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
