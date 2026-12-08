import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About EELA",
  description:
    "Discover the story, design philosophy, and understated luxury aesthetic of EELA women's jewellery.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      <section className="py-20 sm:py-28 border-b border-border bg-cream/50">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
              Our Philosophy
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-black font-light leading-[1.06]">
              Elegance in every detail.
            </h1>
            <p className="text-base sm:text-lg text-espresso/80 leading-relaxed font-light max-w-lg">
              EELA was conceived around a simple belief: the jewellery you reach
              for every day should feel just as intentional as the pieces you
              save for milestone evenings.
            </p>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/3] bg-cream overflow-hidden">
            <Image
              src="/images/campaign/storytelling-craft.jpg"
              alt="EELA jewellery resting on travertine and linen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[960px] px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl text-soft-black font-light">
                Understated Form
              </h2>
              <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
                We favour clean architectural curves, soft organic textures, and
                warm champagne-gold tones that flatter effortlessly without
                overpowering the wearer.
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="font-serif text-3xl text-soft-black font-light">
                Thoughtful Presentation
              </h2>
              <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
                Every piece arrives in a reusable warm ivory linen keepsake box
                and suede pouch, ready to store safely on your dresser or gift
                to someone dear.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif text-2xl text-soft-black italic">
              &ldquo;Made to be remembered.&rdquo;
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors"
            >
              Explore the Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
