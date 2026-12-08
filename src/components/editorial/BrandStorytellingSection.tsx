"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SculpturalJewelScene = dynamic(
  () =>
    import("@/components/three/SculpturalJewelScene").then(
      (mod) => mod.SculpturalJewelScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[380px] sm:min-h-[460px] bg-cream animate-pulse" />
    ),
  }
);

export function BrandStorytellingSection() {
  return (
    <section className="py-20 sm:py-28 bg-cream/55 border-y border-border/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Interactive 3D Studio Piece */}
        <div className="lg:col-span-6 h-[400px] sm:h-[480px] lg:h-[520px] overflow-hidden border border-border/60">
          <SculpturalJewelScene />
        </div>

        {/* Storytelling Copy */}
        <div className="lg:col-span-6 space-y-6 lg:pl-8">
          <p className="text-[10px] tracking-[0.26em] uppercase text-gold">
            Form &amp; Proportion
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-soft-black font-light leading-[1.08]">
            Beauty lives in the details.
          </h2>
          <p className="text-base text-espresso/80 leading-relaxed font-light max-w-lg">
            Every EELA piece begins with proportion—the curve of a hoop that
            frames the face, the weight of a clasp that sits effortlessly at the
            collarbone, and warm finishes selected to complement Indian and
            global skin tones alike.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
            Our sample collection pairs recycled brass and sterling silver cores
            with protective vermeil and gold plating, finished for daily wear
            and packaged in reusable linen keepsake boxes.
          </p>
          <div className="pt-2 flex flex-wrap gap-5">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase hover:bg-soft-black transition-colors"
            >
              Explore Collections
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-espresso/30 text-espresso text-[11px] tracking-[0.2em] uppercase hover:border-espresso transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
