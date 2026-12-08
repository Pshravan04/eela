import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore EELA's curated jewellery edits—Everyday Sculpt, Lumière Edit, Statement Edit, Pearl Reverie, and Gift Collections.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-cream/70 border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 max-w-2xl space-y-4">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
            Curated Edits
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-black font-light">
            The EELA Collections.
          </h1>
          <p className="text-sm sm:text-base text-espresso/75 leading-relaxed">
            Each edit explores a distinct mood—from weightless daily rituals to
            sculptural evening statements and keepsake gift pairings.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 py-16 sm:py-24 space-y-24">
        {COLLECTIONS.map((col, idx) => {
          const matching = PRODUCTS.filter(
            (p) => p.collection.toLowerCase() === col.title.toLowerCase()
          ).slice(0, 4);

          return (
            <section
              key={col.id}
              id={col.slug}
              className="space-y-12 scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-6 relative aspect-[4/3] bg-cream overflow-hidden ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-6 space-y-5 lg:px-6">
                  <p className="text-[10px] tracking-[0.26em] uppercase text-gold">
                    Edit 0{idx + 1} · {col.subtitle}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
                    {col.title}
                  </h2>
                  <p className="text-base text-espresso/80 leading-relaxed max-w-md">
                    {col.description}
                  </p>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-espresso border-b border-espresso/30 pb-1 hover:border-gold hover:text-gold transition-colors"
                  >
                    Shop this edit <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {matching.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
                  {matching.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
