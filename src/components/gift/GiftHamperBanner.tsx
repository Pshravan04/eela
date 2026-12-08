import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

export function GiftHamperBanner() {
  return (
    <section className="py-20 sm:py-28 bg-cream/70 border-y border-border/70">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6 relative aspect-[4/3] bg-cream overflow-hidden border border-border/60">
          <Image
            src="/images/products/reva-gift-edit.jpg"
            alt="Curated EELA luxury jewellery gift hamper box"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-5 lg:pl-6">
          <p className="inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-gold">
            <Gift className="w-3.5 h-3.5" />
            Bespoke Gifting
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-soft-black font-light leading-[1.08]">
            Create your own EELA gift hamper.
          </h2>
          <p className="text-sm sm:text-base text-espresso/80 leading-relaxed max-w-lg">
            Hand-pick up to four pieces—earrings, necklaces, rings, or
            bracelets—watch them nestle into your chosen keepsake box, add a
            calligraphy note, and seal your hamper in one seamless step.
          </p>
          <div className="pt-2">
            <Link
              href="/gift-hamper"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors"
            >
              <span>Build a Gift Hamper</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
