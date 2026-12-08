"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Minus,
  Plus,
  Check,
  Maximize2,
  X,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import type { Product } from "@/types";
import { formatINR } from "@/lib/format";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";
import { PRODUCTS, getRelatedProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0]?.name ?? "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("details");
  const mounted = useHydrated();

  const addToCart = useEelaStore((s) => s.addToCart);
  const wishlist = useEelaStore((s) => s.wishlist);
  const toggleWishlist = useEelaStore((s) => s.toggleWishlist);
  const recentlyViewedIds = useEelaStore((s) => s.recentlyViewed);
  const addRecentlyViewed = useEelaStore((s) => s.addRecentlyViewed);

  useEffect(() => {
    addRecentlyViewed(product.id);
  }, [product.id, addRecentlyViewed]);

  const isWishlisted = mounted && wishlist.includes(product.id);
  const related = getRelatedProducts(product, 4);
  const recentlyViewed = mounted
    ? recentlyViewedIds
        .filter((id) => id !== product.id)
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, 4)
    : [];

  const handleAddToBag = () => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        variantName: selectedVariant,
      },
      quantity
    );
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        variantName: selectedVariant,
      },
      quantity
    );
    useEelaStore.getState().setCartOpen(false);
    router.push("/checkout");
  };

  const accordions = [
    {
      id: "details",
      title: "Specifications & Details",
      content: (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider">
              Dimensions
            </dt>
            <dd className="text-soft-black mt-0.5">
              {product.specifications.dimensions}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider">
              Weight
            </dt>
            <dd className="text-soft-black mt-0.5">
              {product.specifications.weight}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider">
              Closure / Fit
            </dt>
            <dd className="text-soft-black mt-0.5">
              {product.specifications.claspOrFit}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider">
              Finish
            </dt>
            <dd className="text-soft-black mt-0.5">
              {product.specifications.finish}
            </dd>
          </div>
        </dl>
      ),
    },
    {
      id: "care",
      title: "Care Instructions",
      content: (
        <ul className="space-y-2 text-sm text-espresso/80 list-disc pl-4">
          {product.careInstructions.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content: (
        <div className="space-y-2 text-sm text-espresso/80">
          <p>
            Complimentary insured shipping across India on orders above ₹1,999
            (₹149 standard delivery below threshold). Dispatched in 1–2 business
            days.
          </p>
          <p>
            Eligible for 14-day unworn returns and exchanges in original
            packaging.{" "}
            <Link
              href="/policies/returns"
              className="underline underline-offset-4 text-soft-black"
            >
              Read full policy
            </Link>
            .
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground flex items-center gap-2 mb-8"
        >
          <Link href="/" className="hover:text-soft-black">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-soft-black"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-soft-black">{product.name}</span>
        </nav>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] w-full bg-cream overflow-hidden group">
              <Image
                src={product.images[selectedImage] || product.images[0]}
                alt={`${product.name} — view ${selectedImage + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen image viewer"
                className="absolute bottom-4 right-4 w-9 h-9 bg-ivory/90 backdrop-blur-sm flex items-center justify-center text-soft-black hover:bg-ivory transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`Select view ${idx + 1}`}
                    className={cn(
                      "relative aspect-[4/5] bg-cream overflow-hidden border transition-all cursor-pointer",
                      selectedImage === idx
                        ? "border-espresso"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Purchase Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-2 border-b border-border pb-6">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.24em] uppercase text-gold">
                  {product.collection} · Sample Catalogue
                </p>
                <span className="text-[11px] tracking-[0.14em] uppercase text-espresso/75">
                  {product.inStock ? "In Stock" : "Made to Order"}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-xl sm:text-2xl text-soft-black font-normal">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  Incl. of all taxes
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base text-espresso/85 leading-relaxed">
                {product.description}
              </p>
              <p className="font-serif italic text-lg text-espresso/75">
                &ldquo;{product.editorialNote}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground">
                Material:{" "}
                <span className="text-soft-black">{product.material}</span>
              </p>
            </div>

            {/* Variant / Finish Selection */}
            {product.variants.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex justify-between text-xs">
                  <span className="uppercase tracking-[0.16em] text-muted-foreground">
                    Finish / Size
                  </span>
                  <span className="text-soft-black">{selectedVariant}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v) => (
                    <button
                      key={v.name}
                      type="button"
                      onClick={() => setSelectedVariant(v.name)}
                      className={cn(
                        "inline-flex items-center gap-2 px-3.5 py-2 border text-xs transition-colors cursor-pointer",
                        selectedVariant === v.name
                          ? "border-espresso bg-cream text-soft-black font-medium"
                          : "border-border text-soft-black/80 hover:border-espresso/60"
                      )}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-soft-black/20"
                        style={{ backgroundColor: v.swatchHex }}
                      />
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-border bg-ivory h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center text-soft-black/70 hover:text-soft-black cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center text-soft-black/70 hover:text-soft-black cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 h-12 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Bag
                    </>
                  ) : (
                    "Add to Bag"
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={cn(
                    "w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer",
                    isWishlisted
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-border text-soft-black hover:border-espresso"
                  )}
                >
                  <Heart
                    className={cn(
                      "w-4 h-4 stroke-[1.5]",
                      isWishlisted && "fill-current"
                    )}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 border border-espresso text-espresso text-[11px] tracking-[0.22em] uppercase hover:bg-cream transition-colors cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-3 gap-3 py-4 border-y border-border text-[11px] text-espresso/80">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 stroke-[1.4] shrink-0 text-gold" />
                <span>Free shipping ₹1,999+</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 stroke-[1.4] shrink-0 text-gold" />
                <span>14-day returns</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 stroke-[1.4] shrink-0 text-gold" />
                <span>Gift-ready box</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-border border-b border-border">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? "" : acc.id)
                      }
                      className="w-full flex items-center justify-between text-left text-xs tracking-[0.18em] uppercase text-soft-black cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {isOpen && <div className="pt-3.5 pb-1">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Customer Reviews Slot (Honest Empty State) */}
        <section className="mt-20 pt-14 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-gold mb-1.5">
                Customer Impressions
              </p>
              <h2 className="font-serif text-3xl text-soft-black font-light">
                Reviews
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Verified reviews will appear here once live customer orders are
              fulfilled.
            </p>
          </div>
          <div className="bg-cream/50 border border-border p-8 text-center">
            <p className="text-sm text-espresso/80">
              No verified customer reviews yet for {product.name} (sample
              catalogue item).
            </p>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-border">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-gold mb-1.5">
                  Pair With
                </p>
                <h2 className="font-serif text-3xl text-soft-black font-light">
                  Complementary Pieces
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-[11px] tracking-[0.18em] uppercase text-espresso hover:text-gold"
              >
                Explore all
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-20 pt-14 border-t border-border">
            <h2 className="font-serif text-3xl text-soft-black font-light mb-8">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-soft-black/95 flex items-center justify-center p-6"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen viewer"
              className="absolute top-6 right-6 text-ivory/80 hover:text-ivory cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative w-full max-w-3xl aspect-[4/5] max-h-[85vh]">
              <Image
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
