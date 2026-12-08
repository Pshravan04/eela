import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All Jewellery",
  description:
    "Explore EELA's curated collection of earrings, necklaces, bracelets, rings, and hand accessories.",
};

function ShopSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 py-16">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[4/5] bg-cream animate-pulse" />
            <div className="h-4 w-2/3 bg-cream animate-pulse" />
            <div className="h-3 w-1/3 bg-cream animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopCatalogClient />
    </Suspense>
  );
}
