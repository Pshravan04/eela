"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";

export function SearchOverlay() {
  const isSearchOpen = useEelaStore((s) => s.isSearchOpen);
  const setSearchOpen = useEelaStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.material.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-soft-black/40 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Search EELA"
            className="fixed top-0 left-0 right-0 z-50 bg-ivory border-b border-border shadow-2xl"
          >
            <div className="mx-auto max-w-[1200px] px-6 sm:px-10 py-8">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-4 border-b border-espresso/30 pb-4"
              >
                <Search className="w-5 h-5 stroke-[1.5] text-espresso/70" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search hoops, pendants, vermeil, or gifts..."
                  className="flex-1 bg-transparent font-serif text-2xl sm:text-3xl text-soft-black placeholder:text-muted-foreground/70 focus:outline-none"
                />
                {query && (
                  <button
                    type="submit"
                    className="hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-espresso hover:text-gold cursor-pointer"
                  >
                    View all <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 text-soft-black/70 hover:text-soft-black cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </form>

              <div className="mt-8">
                <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-5">
                  {trimmed ? "Matching Pieces" : "Curated Suggestions"}
                </p>
                {matches.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4">
                    No pieces matched &ldquo;{query}&rdquo;. Try searching for
                    hoops, rings, pearls, or necklaces.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {matches.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group block"
                      >
                        <div className="relative aspect-[4/5] bg-cream overflow-hidden mb-2.5">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="220px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="font-serif text-base text-soft-black group-hover:text-gold transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatINR(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
