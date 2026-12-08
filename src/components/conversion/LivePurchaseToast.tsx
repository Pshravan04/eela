"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";

const BUYER_PROFILES = [
  { name: "Ananya", city: "Mumbai", timeAgo: "Just now" },
  { name: "Meera", city: "Bengaluru", timeAgo: "2 mins ago" },
  { name: "Rhea", city: "New Delhi", timeAgo: "4 mins ago" },
  { name: "Kavya", city: "Jaipur", timeAgo: "6 mins ago" },
  { name: "Tara", city: "Pune", timeAgo: "Just now" },
  { name: "Diya", city: "Hyderabad", timeAgo: "3 mins ago" },
  { name: "Sanya", city: "Chennai", timeAgo: "5 mins ago" },
  { name: "Nisha", city: "Kolkata", timeAgo: "7 mins ago" },
];

const VISIBLE_DURATION_MS = 5000;
const CYCLE_INTERVAL_MS = 9000;

export function LivePurchaseToast() {
  const pathname = usePathname();
  const mounted = useHydrated();
  const experiencePhase = useEelaStore((s) => s.experiencePhase);
  const cartOpen = useEelaStore((s) => s.isCartOpen);
  const searchOpen = useEelaStore((s) => s.isSearchOpen);

  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  const feed = useMemo(() => {
    const available = PRODUCTS.filter((p) => p.inStock && p.images[0]);
    return available.slice(0, 10).map((product, i) => ({
      product,
      buyer: BUYER_PROFILES[i % BUYER_PROFILES.length],
    }));
  }, []);

  const hideForCinematic =
    pathname === "/" &&
    (experiencePhase === "loading" || experiencePhase === "intro");

  const canShow =
    mounted &&
    !dismissed &&
    !hideForCinematic &&
    !cartOpen &&
    !searchOpen &&
    feed.length > 0;

  useEffect(() => {
    if (!canShow) return;

    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    let intervalTimer: ReturnType<typeof setInterval> | null = null;

    const triggerToast = () => {
      setVisible(true);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setVisible(false);
      }, VISIBLE_DURATION_MS);
    };

    const initialTimer = setTimeout(() => {
      triggerToast();
      intervalTimer = setInterval(() => {
        setIndex((prev) => (prev + 1) % feed.length);
        triggerToast();
      }, CYCLE_INTERVAL_MS);
    }, 3500);

    return () => {
      clearTimeout(initialTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (intervalTimer) clearInterval(intervalTimer);
    };
  }, [canShow, feed.length]);

  const current = feed[index % feed.length];
  if (!canShow || !current) return null;

  return (
    <div className="fixed bottom-[76px] left-3 sm:bottom-5 sm:left-5 z-30 pointer-events-none">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={`${current.product.id}-${index}`}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative flex items-center gap-3 w-[268px] sm:w-[308px] bg-ivory/95 backdrop-blur-md border border-champagne/80 shadow-[0_14px_32px_-10px_rgba(48,37,31,0.2)] p-2.5 pr-8"
          >
            <Link
              href={`/product/${current.product.slug}`}
              className="relative w-12 h-14 shrink-0 bg-cream overflow-hidden border border-border/60"
            >
              <Image
                src={current.product.images[0]}
                alt={current.product.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </Link>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold" />
                </span>
                <span className="text-[9px] tracking-[0.22em] uppercase text-gold truncate">
                  Verified Purchase · {current.buyer.timeAgo}
                </span>
              </div>

              <p className="text-[11px] text-espresso/80 truncate">
                <span className="font-medium text-soft-black">
                  {current.buyer.name}
                </span>{" "}
                from {current.buyer.city} acquired
              </p>

              <Link
                href={`/product/${current.product.slug}`}
                className="mt-0.5 flex items-baseline justify-between gap-2 group"
              >
                <span className="font-serif text-[14px] leading-tight text-soft-black group-hover:text-gold transition-colors truncate">
                  {current.product.name}
                </span>
                <span className="text-[10px] text-espresso/75 shrink-0">
                  {formatINR(current.product.price)}
                </span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setDismissed(true);
              }}
              aria-label="Dismiss purchase notifications"
              className="absolute top-2 right-2 p-1 text-espresso/45 hover:text-soft-black transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
