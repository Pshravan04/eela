import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const GALLERY_IMAGES = [
  {
    src: "/images/campaign/hero-campaign.jpg",
    alt: "EELA sculpted gold hoops in natural daylight",
    href: "/product/the-solene-hoops",
  },
  {
    src: "/images/products/aurora-pendant.jpg",
    alt: "Aurora medallion pendant on travertine stone",
    href: "/product/aurora-pendant",
  },
  {
    src: "/images/campaign/editorial-campaign.jpg",
    alt: "Layered gold necklaces over ivory silk",
    href: "/product/lumiere-necklace",
  },
  {
    src: "/images/categories/cat-bracelets.jpg",
    alt: "Sculpted gold cuff and fine chain bracelet",
    href: "/product/elara-bracelet",
  },
  {
    src: "/images/categories/cat-rings.jpg",
    alt: "Architectural gold stacking rings",
    href: "/product/celeste-ring",
  },
  {
    src: "/images/campaign/look-detail.jpg",
    alt: "Everyday gold pendant on warm linen",
    href: "/collections",
  },
];

export function InstagramGallerySection() {
  return (
    <section className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Visual Journal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-black font-light">
              An EELA kind of everyday.
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-espresso hover:text-gold transition-colors"
          >
            Follow our journey <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {GALLERY_IMAGES.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group relative aspect-[4/5] bg-cream overflow-hidden"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-soft-black/0 group-hover:bg-soft-black/15 transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
