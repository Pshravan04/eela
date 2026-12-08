"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Clock, Copy, Gift, Sparkles } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";

function getSecondsUntilMidnight(): number {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(23, 59, 59, 999);
  const diff = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
  return diff > 0 ? diff : 14400;
}

function formatCountdown(totalSeconds: number) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return {
    hrs: String(hrs).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

export function StickyOfferCountdown() {
  const pathname = usePathname();
  const mounted = useHydrated();
  const experiencePhase = useEelaStore((s) => s.experiencePhase);
  const cartOpen = useEelaStore((s) => s.isCartOpen);
  const searchOpen = useEelaStore((s) => s.isSearchOpen);

  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(19425);

  const hideForCinematic =
    pathname === "/" &&
    (experiencePhase === "loading" || experiencePhase === "intro");

  const canShow =
    mounted && !hideForCinematic && !cartOpen && !searchOpen;

  useEffect(() => {
    if (!mounted) return;
    const raf = requestAnimationFrame(() => {
      setSecondsLeft(getSecondsUntilMidnight());
    });
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : getSecondsUntilMidnight()));
    }, 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, [mounted]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText("EELA10");
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (!canShow) return null;

  const { hrs, mins, secs } = formatCountdown(secondsLeft);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col items-end gap-2">
      {/* Expanded Countdown Offer Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[292px] sm:w-[316px] bg-espresso text-ivory border border-gold/40 shadow-[0_18px_40px_-10px_rgba(48,37,31,0.45)] p-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-ivory/15">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span className="text-[9px] tracking-[0.26em] uppercase text-champagne">
                  Festive Edit Privilege
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize countdown offer"
                className="p-1 text-ivory/65 hover:text-ivory transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3">
              <p className="font-serif text-[20px] leading-snug text-ivory">
                10% Off + Linen Keepsake Box
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-ivory/75">
                Use code <span className="text-champagne font-medium">EELA10</span> on your first order. Ends tonight at midnight.
              </p>
            </div>

            {/* Live Countdown Grid */}
            <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
              <div className="bg-ivory/10 border border-ivory/15 py-1.5">
                <span className="block font-serif text-lg leading-none tabular-nums">
                  {hrs}
                </span>
                <span className="mt-1 block text-[8px] tracking-[0.22em] uppercase text-ivory/65">
                  Hours
                </span>
              </div>
              <div className="bg-ivory/10 border border-ivory/15 py-1.5">
                <span className="block font-serif text-lg leading-none tabular-nums">
                  {mins}
                </span>
                <span className="mt-1 block text-[8px] tracking-[0.22em] uppercase text-ivory/65">
                  Mins
                </span>
              </div>
              <div className="bg-ivory/10 border border-ivory/15 py-1.5">
                <span className="block font-serif text-lg leading-none tabular-nums">
                  {secs}
                </span>
                <span className="mt-1 block text-[8px] tracking-[0.22em] uppercase text-ivory/65">
                  Secs
                </span>
              </div>
            </div>

            {/* Sticky Offer Actions */}
            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCode}
                className="flex-1 py-2 px-3 border border-champagne/60 text-champagne hover:bg-champagne hover:text-espresso text-[10px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> EELA10
                  </>
                )}
              </button>
              <Link
                href="/shop"
                onClick={() => setExpanded(false)}
                className="flex-1 py-2 px-3 bg-ivory text-espresso hover:bg-champagne text-[10px] tracking-[0.2em] uppercase transition-colors text-center font-medium"
              >
                Shop Offer
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Floating Action Buttons + Compact Countdown Pill */}
      <div className="flex items-center gap-2">
        <Link
          href="/gift-hamper"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-ivory/95 backdrop-blur-md border border-champagne/80 text-espresso hover:bg-espresso hover:text-ivory text-[10px] tracking-[0.2em] uppercase shadow-[0_10px_28px_-8px_rgba(48,37,31,0.2)] transition-colors"
        >
          <Gift className="w-3.5 h-3.5 text-gold" />
          <span>Gift Hamper</span>
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2.5 bg-espresso text-ivory hover:bg-soft-black border border-gold/45 shadow-[0_12px_30px_-8px_rgba(48,37,31,0.38)] transition-colors cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5 text-champagne shrink-0" />
          <span className="text-[10px] tracking-[0.2em] uppercase">
            10% Off
          </span>
          <span className="h-3 w-px bg-ivory/25" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.12em] text-champagne tabular-nums">
            {hrs}:{mins}:{secs}
          </span>
        </button>
      </div>
    </div>
  );
}
