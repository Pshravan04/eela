"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function BestsellersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const distance = Math.min(trackRef.current.clientWidth * 0.75, 680);
    trackRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 sm:py-28 bg-ivory overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Most Loved
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
              EELA Bestsellers
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll bestsellers left"
              className="w-10 h-10 border border-border flex items-center justify-center text-soft-black hover:border-espresso transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll bestsellers right"
              className="w-10 h-10 border border-border flex items-center justify-center text-soft-black hover:border-espresso transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {bestsellers.map((product) => (
            <div
              key={product.id}
              className="w-[68%] sm:w-[42%] lg:w-[27%] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:text-left">
          <Link
            href="/shop?sort=bestselling"
            className="text-[11px] tracking-[0.2em] uppercase text-espresso border-b border-espresso/30 pb-1 hover:border-gold hover:text-gold transition-colors"
          >
            View all bestsellers
          </Link>
        </div>
      </div>
    </section>
  );
}
