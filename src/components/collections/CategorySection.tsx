"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORY_TILES } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

export function CategorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCat = CATEGORY_TILES[activeIndex] ?? CATEGORY_TILES[0];

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#30251F] text-ivory overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-ivory/15 mb-12 lg:mb-16">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-champagne mb-2.5">
              Categories · Signature Silhouettes
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory font-light leading-[1.05]">
              Shop by silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-champagne hover:text-ivory transition-colors w-fit"
          >
            Explore full catalogue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Asymmetric 12-Col Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Interactive Numbered Category Index */}
          <div className="lg:col-span-6 divide-y divide-ivory/15 border-y border-ivory/15">
            {CATEGORY_TILES.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const count = PRODUCTS.filter(
                (p) => p.category === cat.name
              ).length;

              return (
                <Link
                  key={cat.slug}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group py-5 sm:py-6 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-center gap-5 sm:gap-7 min-w-0">
                    {/* Mobile thumbnail */}
                    <div className="relative w-14 h-16 shrink-0 overflow-hidden bg-soft-black/40 lg:hidden">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <span
                      className={cn(
                        "hidden sm:inline-block text-[11px] tracking-[0.22em] tabular-nums transition-colors duration-300",
                        isActive ? "text-champagne" : "text-ivory/40"
                      )}
                    >
                      0{idx + 1}
                    </span>

                    <div
                      className={cn(
                        "transition-transform duration-500 ease-out min-w-0",
                        isActive && "lg:translate-x-2"
                      )}
                    >
                      <div className="flex items-baseline gap-3">
                        <h3
                          className={cn(
                            "font-serif text-3xl sm:text-4xl lg:text-[44px] leading-none font-light transition-colors duration-300",
                            isActive
                              ? "text-ivory"
                              : "text-ivory/60 group-hover:text-ivory"
                          )}
                        >
                          {cat.name}
                        </h3>
                        <span className="text-[10px] tracking-[0.18em] uppercase text-champagne/70">
                          ({count})
                        </span>
                      </div>
                      <p
                        className={cn(
                          "text-xs sm:text-sm mt-1.5 transition-colors duration-300 truncate",
                          isActive ? "text-champagne/90" : "text-ivory/45"
                        )}
                      >
                        {cat.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300",
                      isActive
                        ? "border-champagne bg-champagne text-[#30251F] rotate-45"
                        : "border-ivory/25 text-ivory/60 group-hover:border-champagne group-hover:text-champagne"
                    )}
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Tall Editorial Category Preview Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-6">
            <Link
              href={`/shop?category=${encodeURIComponent(activeCat.name)}`}
              className="group relative block aspect-[4/5] w-full max-w-[520px] ml-auto overflow-hidden bg-[#241B16] border border-ivory/15"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCat.slug}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeCat.image}
                    alt={activeCat.name}
                    fill
                    sizes="520px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#30251F]/90 via-[#30251F]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-8 bottom-8 z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.26em] uppercase text-champagne mb-1">
                    Explore Category
                  </p>
                  <p className="font-serif text-3xl text-ivory font-light">
                    {activeCat.name}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-ivory border-b border-champagne/60 pb-1 group-hover:text-champagne transition-colors">
                  Shop Edit <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
