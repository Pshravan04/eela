"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "What materials are used in EELA's sample collection?",
    a: "Our curated sample catalogue features 18k gold vermeil, 22k gold plated recycled brass, 925 sterling silver, and natural freshwater pearls. Each product page lists its exact material composition.",
  },
  {
    q: "How do I care for gold vermeil and plated jewellery?",
    a: "Apply perfumes, lotions, and hairspray before wearing your jewellery. Remove pieces before swimming or showering, and store them in the provided EELA suede pouch or linen box.",
  },
  {
    q: "What are the shipping charges across India?",
    a: "We offer complimentary insured shipping across India on orders above ₹1,999. For orders below ₹1,999, a standard shipping fee of ₹149 applies.",
  },
  {
    q: "What is your return and exchange policy?",
    a: "Unworn pieces in their original packaging with tags intact are eligible for return or exchange within 14 days of delivery. Earrings must have hygiene seals unbroken.",
  },
  {
    q: "Do EELA orders arrive gift-ready?",
    a: "Yes. Every EELA order is presented in our warm ivory linen keepsake box with a soft travel pouch.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[820px] px-6 space-y-12">
        <div className="space-y-3 border-b border-border pb-8">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
            Assistance
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="divide-y divide-border border-b border-border">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-xl sm:text-2xl text-soft-black font-light">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 shrink-0 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="pt-3 text-sm sm:text-base text-espresso/80 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
