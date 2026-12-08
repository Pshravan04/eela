"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { SHOP_THE_LOOK_HOTSPOTS } from "@/data/collections";
import { getProductBySlug } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useEelaStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

export function ShopTheLookSection() {
  const [activeId, setActiveId] = useState<string>(
    SHOP_THE_LOOK_HOTSPOTS[0].id
  );
  const addToCart = useEelaStore((s) => s.addToCart);

  const activeHotspot =
    SHOP_THE_LOOK_HOTSPOTS.find((h) => h.id === activeId) ??
    SHOP_THE_LOOK_HOTSPOTS[0];
  const activeProduct = getProductBySlug(activeHotspot.productSlug);

  return (
    <section className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Interactive Lifestyle Composition */}
        <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[5/5] bg-cream overflow-hidden">
          <Image
            src="/images/campaign/shop-the-look.jpg"
            alt="Model styling layered EELA gold earrings, necklace, bracelet, and ring"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
          {SHOP_THE_LOOK_HOTSPOTS.map((spot) => {
            const isActive = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                aria-label={`Inspect ${spot.label}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer",
                  isActive
                    ? "bg-espresso text-ivory scale-110 ring-4 ring-ivory/50"
                    : "bg-ivory/90 text-soft-black hover:scale-105 shadow-md"
                )}
              >
                <Plus
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-300",
                    isActive && "rotate-45"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Selected Piece Reveal */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Shop the Look
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
              Effortless layering, styled together.
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Select any point on the portrait to explore the piece.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SHOP_THE_LOOK_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                className={cn(
                  "px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer",
                  spot.id === activeId
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-border text-soft-black/75 hover:border-espresso"
                )}
              >
                {spot.label}
              </button>
            ))}
          </div>

          {activeProduct && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="border border-border bg-cream/40 p-5 flex gap-5 items-center"
              >
                <Link
                  href={`/product/${activeProduct.slug}`}
                  className="relative w-24 h-28 bg-cream shrink-0 overflow-hidden"
                >
                  <Image
                    src={activeProduct.images[0]}
                    alt={activeProduct.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 space-y-2">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    {activeProduct.category}
                  </p>
                  <Link
                    href={`/product/${activeProduct.slug}`}
                    className="block font-serif text-2xl text-soft-black hover:text-gold transition-colors truncate"
                  >
                    {activeProduct.name}
                  </Link>
                  <p className="text-sm text-espresso font-medium">
                    {formatINR(activeProduct.price)}
                  </p>
                  <div className="pt-1 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          productId: activeProduct.id,
                          slug: activeProduct.slug,
                          name: activeProduct.name,
                          price: activeProduct.price,
                          image: activeProduct.images[0],
                          variantName:
                            activeProduct.variants[0]?.name ?? "Standard",
                        })
                      }
                      className="text-[11px] tracking-[0.18em] uppercase bg-espresso text-ivory px-4 py-2 hover:bg-soft-black transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                    <Link
                      href={`/product/${activeProduct.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] tracking-[0.16em] uppercase text-soft-black hover:text-gold transition-colors"
                    >
                      View <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
