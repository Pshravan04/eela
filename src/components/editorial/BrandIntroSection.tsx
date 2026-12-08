"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intro-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="brand-intro"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-ivory overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 space-y-6 lg:pr-10">
          <p className="intro-reveal text-[10px] tracking-[0.26em] uppercase text-gold">
            The House of EELA
          </p>
          <h2 className="intro-reveal font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-soft-black font-light">
            Some details change everything.
          </h2>
          <div className="intro-line origin-left h-px w-24 bg-champagne" />
          <p className="intro-reveal text-base sm:text-lg text-espresso/80 leading-relaxed max-w-md font-light">
            Thoughtfully selected jewellery that brings a little more beauty to
            every moment. Designed for women who favour quiet confidence over
            noise.
          </p>
          <div className="intro-reveal pt-2">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-soft-black border-b border-soft-black/30 pb-1 hover:border-gold hover:text-gold transition-colors"
            >
              Read our philosophy
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="intro-reveal relative aspect-[4/5] w-full max-w-[540px] lg:ml-auto bg-cream overflow-hidden">
            <Image
              src="/images/campaign/editorial-intro.jpg"
              alt="Minimalist gold pendant necklace on warm skin"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
