"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const qParam = searchParams.get("q") || "";
  const [query, setQuery] = useState(qParam);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setQuery(qParam));
    return () => cancelAnimationFrame(raf);
  }, [qParam]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.material.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : PRODUCTS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace(
      query.trim()
        ? `/search?q=${encodeURIComponent(query.trim())}`
        : "/search",
      { scroll: false }
    );
  };

  return (
    <div className="bg-ivory min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 space-y-12">
        <div className="max-w-2xl space-y-5">
          <p className="text-[10px] tracking-[0.26em] uppercase text-gold">
            Search
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            {trimmed ? `Results for “${query}”` : "Search the Collection"}
          </h1>
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-b border-espresso/40 pb-3"
          >
            <Search className="w-5 h-5 stroke-[1.5] text-espresso/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search earrings, necklaces, pearls, gifts..."
              className="flex-1 bg-transparent text-base text-soft-black placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="text-[11px] tracking-[0.2em] uppercase text-espresso hover:text-gold cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12">
            No pieces matched your search. Try &ldquo;hoops&rdquo;,
            &ldquo;pendant&rdquo;, &ldquo;pearl&rdquo;, or &ldquo;cuff&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-20">
          <div className="h-48 bg-cream animate-pulse" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
