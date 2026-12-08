"use client";

import { useState } from "react";
import Link from "next/link";
import { Link000 } from "@/components/ui/skiper-ui/skiper40";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="bg-espresso text-ivory pt-20 pb-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          {/* Brand Statement */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block font-serif text-2xl tracking-[0.36em] uppercase text-ivory"
            >
              EELA
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              Elegance in every detail. Modern women&apos;s jewellery crafted
              for quiet confidence, effortless layering, and everyday moments
              worth remembering.
            </p>
            <p className="text-[11px] tracking-[0.16em] uppercase text-champagne/80">
              Demonstration Storefront · Sample Catalogue
            </p>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-champagne">
              Shop
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link000 href="/shop" className="w-fit hover:text-ivory">
                  All Jewellery
                </Link000>
              </li>
              <li>
                <Link000
                  href="/shop?category=Earrings"
                  className="w-fit hover:text-ivory"
                >
                  Earrings
                </Link000>
              </li>
              <li>
                <Link000
                  href="/shop?category=Necklaces"
                  className="w-fit hover:text-ivory"
                >
                  Necklaces
                </Link000>
              </li>
              <li>
                <Link000
                  href="/shop?category=Bracelets"
                  className="w-fit hover:text-ivory"
                >
                  Bracelets
                </Link000>
              </li>
              <li>
                <Link000
                  href="/shop?category=Rings"
                  className="w-fit hover:text-ivory"
                >
                  Rings
                </Link000>
              </li>
              <li>
                <Link000
                  href="/gift-hamper"
                  className="w-fit hover:text-ivory"
                >
                  Custom Gift Hamper
                </Link000>
              </li>
              <li>
                <Link000
                  href="/collections"
                  className="w-fit hover:text-ivory"
                >
                  Collections
                </Link000>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-champagne">
              Customer Care &amp; House
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link000 href="/about" className="w-fit hover:text-ivory">
                  About EELA
                </Link000>
              </li>
              <li>
                <Link000 href="/contact" className="w-fit hover:text-ivory">
                  Contact Us
                </Link000>
              </li>
              <li>
                <Link000 href="/faq" className="w-fit hover:text-ivory">
                  Frequently Asked Questions
                </Link000>
              </li>
              <li>
                <Link000
                  href="/policies/shipping"
                  className="w-fit hover:text-ivory"
                >
                  Shipping Information
                </Link000>
              </li>
              <li>
                <Link000
                  href="/policies/returns"
                  className="w-fit hover:text-ivory"
                >
                  Returns &amp; Exchanges
                </Link000>
              </li>
              <li>
                <Link000
                  href="/policies/privacy"
                  className="w-fit hover:text-ivory"
                >
                  Privacy Policy
                </Link000>
              </li>
              <li>
                <Link000
                  href="/policies/terms"
                  className="w-fit hover:text-ivory"
                >
                  Terms &amp; Conditions
                </Link000>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-champagne">
              The EELA Letter
            </p>
            <p className="text-sm text-ivory/75">
              Private previews, seasonal edits, and stories from our studio.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex border-b border-ivory/30 focus-within:border-champagne transition-colors pb-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 bg-transparent text-sm text-ivory placeholder:text-ivory/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[11px] tracking-[0.18em] uppercase text-champagne hover:text-ivory transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
              {status === "success" && (
                <p className="text-xs text-champagne">
                  Thank you. You are on the EELA guest list.
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-red-300">
                  Please enter a valid email address.
                </p>
              )}
            </form>
            <div className="pt-2 flex items-center gap-4 text-[11px] tracking-[0.14em] uppercase text-ivory/60">
              <span>UPI</span>
              <span>·</span>
              <span>Cards</span>
              <span>·</span>
              <span>NetBanking</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Payment Strip */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <p>© 2026 EELA Jewellery. All rights reserved.</p>
          <p>
            Currency: INR (₹) · Razorpay-ready architecture · Sample catalogue
          </p>
        </div>

        {/* Monumental Wordmark */}
        <div className="pt-4 pb-2 select-none pointer-events-none text-center">
          <p className="font-serif text-[clamp(4.5rem,18vw,14rem)] leading-[0.85] tracking-[0.28em] text-ivory/[0.08] uppercase pl-[0.28em]">
            EELA
          </p>
        </div>
      </div>
    </footer>
  );
}
