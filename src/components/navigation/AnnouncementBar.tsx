"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/utils";

const ANNOUNCEMENTS = [
  "Complimentary shipping on orders above ₹1,999",
  "Presented in our signature linen keepsake box",
  "Welcome privilege: enjoy 10% off your first edit with code EELA10",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const pathname = usePathname();
  const mounted = useHydrated();
  const experiencePhase = useEelaStore((s) => s.experiencePhase);
  const hideForCinematic =
    pathname === "/" &&
    mounted &&
    (experiencePhase === "loading" || experiencePhase === "intro");

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={cn(
        "relative z-50 bg-espresso text-ivory h-8 flex items-center justify-center overflow-hidden px-4 transition-all duration-700 ease-out",
        hideForCinematic
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      )}
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] tracking-[0.18em] uppercase text-ivory/90 text-center truncate"
        >
          {ANNOUNCEMENTS[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
