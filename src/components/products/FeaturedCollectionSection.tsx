"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

const FILTER_TABS: ("Featured" | ProductCategory)[] = [
  "Featured",
  "Earrings",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Jewellery Sets",
];

export function FeaturedCollectionSection() {
  const [activeTab, setActiveTab] = useState<"Featured" | ProductCategory>(
    "Featured"
  );

  const visibleProducts =
    activeTab === "Featured"
      ? PRODUCTS.filter((p) => p.isFeatured).slice(0, 8)
      : PRODUCTS.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <section
      id="shop-featured"
      className="py-16 sm:py-24 bg-ivory border-t border-border/60"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Curated Edit · Sample Catalogue
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
              Curated for you.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">
              Pieces worth keeping close.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase border transition-colors cursor-pointer",
                    activeTab === tab
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-transparent text-soft-black/75 border-border hover:border-espresso"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-espresso hover:text-gold transition-colors ml-2"
            >
              Shop all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
          {visibleProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
