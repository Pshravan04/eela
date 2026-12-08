"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function EditorialCampaignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { clipPath: "inset(6% 0% 6% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".campaign-text",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[75vh] lg:min-h-[82vh] flex items-center overflow-hidden bg-espresso"
    >
      <div ref={mediaRef} className="absolute inset-0 w-full h-full">
        <Image
          src="/images/campaign/editorial-campaign.jpg"
          alt="Woman wearing layered EELA gold necklaces over warm cream silk"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-soft-black/75 via-soft-black/35 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12 py-24">
        <div className="max-w-lg space-y-5">
          <p className="campaign-text text-[10px] tracking-[0.28em] uppercase text-champagne">
            Campaign · Lumière Edit
          </p>
          <h2 className="campaign-text font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-ivory font-light">
            Made for the moments that matter.
          </h2>
          <p className="campaign-text text-sm sm:text-base text-ivory/85 leading-relaxed font-light">
            Layered warmth, fluid silhouettes, and pieces designed to catch the
            light—whether it is an ordinary Tuesday morning or an evening to
            remember.
          </p>
          <div className="campaign-text pt-2">
            <Link
              href="/collections?edit=lumiere-edit"
              className="inline-block px-8 py-3.5 bg-ivory text-soft-black text-[11px] tracking-[0.22em] uppercase hover:bg-champagne transition-colors"
            >
              Discover Lumière
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
