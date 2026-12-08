"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  Check,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { ProductCategory, ProductMaterial } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Earrings",
  "Necklaces",
  "Bracelets",
  "Rings",
  "Hand Accessories",
  "Jewellery Sets",
];

const MATERIALS: {
  value: "All" | ProductMaterial;
  label: string;
  swatch?: string;
}[] = [
  { value: "All", label: "All Materials" },
  { value: "18k Gold Vermeil", label: "18k Gold Vermeil", swatch: "#D6C1A0" },
  {
    value: "22k Gold Plated Brass",
    label: "22k Gold Plated Brass",
    swatch: "#B69A6A",
  },
  {
    value: "Freshwater Pearl & Gold",
    label: "Freshwater Pearl & Gold",
    swatch: "#F0EDE5",
  },
];

const EDITS = [
  { value: "all", label: "All Edits" },
  { value: "new", label: "New Arrivals" },
  { value: "bestseller", label: "Bestsellers" },
  { value: "everyday", label: "Everyday Jewellery" },
  { value: "statement", label: "Statement Jewellery" },
  { value: "gift", label: "Gift Collections" },
];

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-1500", label: "Under ₹1,500", min: 0, max: 1499 },
  { id: "1500-2200", label: "₹1,500 – ₹2,200", min: 1500, max: 2200 },
  { id: "above-2200", label: "₹2,200+", min: 2201, max: Infinity },
];

type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "bestselling";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "bestselling", label: "Bestselling" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCat = searchParams.get("category") as ProductCategory | null;
  const initialFilter = searchParams.get("filter");
  const initialSort = (searchParams.get("sort") as SortOption) || "featured";

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >(initialCat && CATEGORIES.includes(initialCat) ? initialCat : "All");
  const [selectedMaterial, setSelectedMaterial] = useState<
    "All" | ProductMaterial
  >("All");
  const [selectedPrice, setSelectedPrice] = useState<string>("all");
  const [editFilter, setEditFilter] = useState<string>(initialFilter || "all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const cat = searchParams.get("category") as ProductCategory | null;
      const flt = searchParams.get("filter");
      const srt = searchParams.get("sort") as SortOption | null;
      if (cat && CATEGORIES.includes(cat)) setSelectedCategory(cat);
      else if (!cat) setSelectedCategory("All");
      if (flt) setEditFilter(flt);
      else setEditFilter("all");
      if (srt) setSortBy(srt);
    });
    return () => cancelAnimationFrame(raf);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const priceRule =
      PRICE_RANGES.find((p) => p.id === selectedPrice) ?? PRICE_RANGES[0];
    const q = searchTerm.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory)
        return false;
      if (selectedMaterial !== "All" && p.material !== selectedMaterial)
        return false;
      if (p.price < priceRule.min || p.price > priceRule.max) return false;

      if (editFilter === "new" && !p.isNewArrival) return false;
      if (editFilter === "bestseller" && !p.isBestseller) return false;
      if (editFilter === "everyday" && !p.isEveryday) return false;
      if (editFilter === "statement" && !p.isStatement) return false;
      if (editFilter === "gift" && !p.isGift) return false;

      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.material.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return (
            Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
          );
        case "bestselling":
          return (
            Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller))
          );
        case "featured":
        default:
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      }
    });
  }, [
    selectedCategory,
    selectedMaterial,
    selectedPrice,
    editFilter,
    searchTerm,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedMaterial("All");
    setSelectedPrice("all");
    setEditFilter("all");
    setSearchTerm("");
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const refineCount =
    (selectedMaterial !== "All" ? 1 : 0) +
    (selectedPrice !== "all" ? 1 : 0) +
    (editFilter !== "all" ? 1 : 0) +
    (searchTerm.trim() ? 1 : 0);

  const hasActiveFilters = selectedCategory !== "All" || refineCount > 0;
  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.value === sortBy)?.label ?? "Featured";

  return (
    <div className="bg-ivory min-h-screen">
      {/* Collection Banner */}
      <section className="bg-cream/70 border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
              EELA Catalogue · Sample Collection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-black font-light">
              Discover EELA.
            </h1>
            <p className="text-sm sm:text-base text-espresso/75 leading-relaxed">
              Sculpted hoops, fluid necklaces, stacking rings, and hand
              accessories designed for effortless everyday luxury.
            </p>
          </div>
          <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
            Showing {filteredProducts.length} of {PRODUCTS.length} pieces
          </p>
        </div>
      </section>

      {/* Clean Editorial Filter & Sort Bar */}
      <div className="sticky top-16 lg:top-[72px] z-30 bg-ivory/95 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills — cleanly wrapped, zero clipping */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              const isActive = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-all cursor-pointer border",
                    isActive
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-transparent text-soft-black/75 border-transparent hover:border-border hover:text-soft-black"
                  )}
                >
                  {cat}
                  <span
                    className={cn(
                      "ml-1.5 text-[10px]",
                      isActive ? "text-champagne" : "text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Filter Drawer Trigger + Editorial Sort Menu */}
          <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 border-t border-border/60 pt-3 lg:border-t-0 lg:pt-0">
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(true)}
              className={cn(
                "inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase border px-4 py-2 transition-colors cursor-pointer",
                refineCount > 0
                  ? "border-espresso bg-cream text-espresso font-medium"
                  : "border-border text-soft-black hover:border-espresso"
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Filter &amp; Refine</span>
              {refineCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[9px] rounded-full bg-espresso text-ivory">
                  {refineCount}
                </span>
              )}
            </button>

            {/* Custom Editorial Sort Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSortMenuOpen((v) => !v)}
                aria-expanded={sortMenuOpen}
                className="inline-flex items-center gap-2.5 border border-border px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-soft-black hover:border-espresso transition-colors cursor-pointer bg-ivory"
              >
                <span className="text-muted-foreground">Sort:</span>
                <span>{activeSortLabel}</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    sortMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {sortMenuOpen && (
                  <>
                    <div
                      onClick={() => setSortMenuOpen(false)}
                      className="fixed inset-0 z-30"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-1.5 w-52 bg-ivory border border-border shadow-xl z-40 py-1.5"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.value);
                            setSortMenuOpen(false);
                          }}
                          className={cn(
                            "w-full px-4 py-2.5 text-left text-xs flex items-center justify-between transition-colors cursor-pointer",
                            sortBy === opt.value
                              ? "bg-cream text-espresso font-medium"
                              : "text-soft-black/80 hover:bg-cream/50"
                          )}
                        >
                          <span>{opt.label}</span>
                          {sortBy === opt.value && (
                            <Check className="w-3.5 h-3.5 text-gold" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 pt-6 flex flex-wrap items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mr-1">
            Active:
          </span>
          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="inline-flex items-center gap-1.5 bg-cream border border-border px-3 py-1 text-xs text-espresso cursor-pointer hover:border-espresso"
            >
              {selectedCategory} <X className="w-3 h-3" />
            </button>
          )}
          {editFilter !== "all" && (
            <button
              type="button"
              onClick={() => setEditFilter("all")}
              className="inline-flex items-center gap-1.5 bg-cream border border-border px-3 py-1 text-xs text-espresso cursor-pointer hover:border-espresso"
            >
              {EDITS.find((e) => e.value === editFilter)?.label}{" "}
              <X className="w-3 h-3" />
            </button>
          )}
          {selectedMaterial !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedMaterial("All")}
              className="inline-flex items-center gap-1.5 bg-cream border border-border px-3 py-1 text-xs text-espresso cursor-pointer hover:border-espresso"
            >
              {selectedMaterial} <X className="w-3 h-3" />
            </button>
          )}
          {selectedPrice !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedPrice("all")}
              className="inline-flex items-center gap-1.5 bg-cream border border-border px-3 py-1 text-xs text-espresso cursor-pointer hover:border-espresso"
            >
              {PRICE_RANGES.find((r) => r.id === selectedPrice)?.label}{" "}
              <X className="w-3 h-3" />
            </button>
          )}
          {searchTerm.trim() && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="inline-flex items-center gap-1.5 bg-cream border border-border px-3 py-1 text-xs text-espresso cursor-pointer hover:border-espresso"
            >
              &ldquo;{searchTerm.trim()}&rdquo; <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs underline underline-offset-4 text-muted-foreground hover:text-soft-black ml-2 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Product Grid */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <p className="font-serif text-3xl text-soft-black font-light">
              No pieces match this selection.
            </p>
            <p className="text-sm text-muted-foreground">
              Adjust your filters or explore the full EELA collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 px-7 py-3 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase hover:bg-soft-black transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
            {filteredProducts.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={i < 4}
              />
            ))}
          </div>
        )}
      </div>

      {/* Unified Slide-Over Filter & Refine Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-soft-black/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Filter & Refine"
              className="fixed left-0 top-0 bottom-0 z-50 w-full max-w-[380px] bg-ivory border-r border-border p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-[9px] tracking-[0.26em] uppercase text-gold">
                      Catalogue
                    </p>
                    <h2 className="font-serif text-2xl text-soft-black font-light">
                      Filter &amp; Refine
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFilterDrawerOpen(false)}
                    aria-label="Close filters"
                    className="p-1 text-soft-black/70 hover:text-soft-black cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>

                {/* Keyword Search */}
                <div className="space-y-2.5">
                  <label
                    htmlFor="shop-keyword-filter"
                    className="block text-[10px] tracking-[0.22em] uppercase text-muted-foreground"
                  >
                    Keyword
                  </label>
                  <div className="flex items-center gap-2 border border-border bg-cream/40 px-3 py-2 focus-within:border-gold">
                    <Search className="w-3.5 h-3.5 text-muted-foreground" />
                    <input
                      id="shop-keyword-filter"
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Hoops, pearl, pendant..."
                      className="flex-1 bg-transparent text-xs text-soft-black placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>
                </div>

                {/* Curated Edits */}
                <div className="space-y-2.5">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                    Curated Edit
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {EDITS.map((ed) => (
                      <button
                        key={ed.value}
                        type="button"
                        onClick={() => setEditFilter(ed.value)}
                        className={cn(
                          "px-3 py-1.5 text-xs border transition-colors cursor-pointer",
                          editFilter === ed.value
                            ? "border-espresso bg-espresso text-ivory"
                            : "border-border text-soft-black/80 hover:border-espresso"
                        )}
                      >
                        {ed.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material Swatches */}
                <div className="space-y-2.5">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                    Material &amp; Finish
                  </p>
                  <div className="flex flex-col gap-2">
                    {MATERIALS.map((mat) => (
                      <button
                        key={mat.value}
                        type="button"
                        onClick={() => setSelectedMaterial(mat.value)}
                        className={cn(
                          "text-left px-3.5 py-2.5 text-xs border transition-colors flex items-center justify-between cursor-pointer",
                          selectedMaterial === mat.value
                            ? "border-espresso bg-cream text-espresso font-medium"
                            : "border-border text-soft-black/80 hover:border-espresso/60"
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {mat.swatch && (
                            <span
                              className="w-3 h-3 rounded-full border border-soft-black/20"
                              style={{ backgroundColor: mat.swatch }}
                            />
                          )}
                          {mat.label}
                        </span>
                        {selectedMaterial === mat.value && (
                          <Check className="w-3.5 h-3.5 text-gold" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-2.5">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                    Price Range
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {PRICE_RANGES.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedPrice(r.id)}
                        className={cn(
                          "px-3 py-2 text-xs border transition-colors cursor-pointer",
                          selectedPrice === r.id
                            ? "border-espresso bg-cream text-espresso font-medium"
                            : "border-border text-soft-black/80 hover:border-espresso/60"
                        )}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-8 border-t border-border grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="py-3 border border-border text-[11px] tracking-[0.18em] uppercase text-soft-black hover:bg-cream transition-colors cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="py-3 bg-espresso text-ivory text-[11px] tracking-[0.18em] uppercase hover:bg-soft-black transition-colors cursor-pointer"
                >
                  View ({filteredProducts.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
