"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, User, Heart, ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link000 } from "@/components/ui/skiper-ui/skiper40";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";
import { CATEGORY_TILES, COLLECTIONS } from "@/data/collections";
import { SoundToggle } from "@/components/audio/SoundToggle";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useHydrated();

  const cartCount = useEelaStore((s) => s.getCartCount());
  const wishlistCount = useEelaStore((s) => s.wishlist.length);
  const setCartOpen = useEelaStore((s) => s.setCartOpen);
  const setSearchOpen = useEelaStore((s) => s.setSearchOpen);
  const experiencePhase = useEelaStore((s) => s.experiencePhase);
  const bagConfirmation = useEelaStore((s) => s.bagConfirmation);
  const clearBagConfirmation = useEelaStore((s) => s.clearBagConfirmation);

  const hideForCinematic =
    isHome &&
    mounted &&
    (experiencePhase === "loading" || experiencePhase === "intro");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMegaOpen(false);
      setMobileOpen(false);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const useLightText = false;

  return (
    <header
      onMouseLeave={() => setMegaOpen(false)}
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-700 ease-out delay-150",
        hideForCinematic
          ? "-translate-y-3 opacity-0 pointer-events-none -mb-16 lg:-mb-[72px]"
          : isHome && !scrolled && !megaOpen
          ? "translate-y-0 opacity-100 bg-ivory/80 backdrop-blur-sm border-b border-transparent -mb-16 lg:-mb-[72px]"
          : "translate-y-0 opacity-100 bg-ivory/95 backdrop-blur-md border-b border-border/80"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-16 lg:h-[72px] flex items-center justify-between">
        {/* Left Navigation (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[12px] tracking-[0.16em] uppercase"
        >
          <button
            type="button"
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen((v) => !v)}
            aria-expanded={megaOpen}
            className={cn(
              "relative py-1 transition-colors cursor-pointer",
              useLightText
                ? "text-ivory hover:text-champagne"
                : "text-soft-black hover:text-espresso"
            )}
          >
            Shop
          </button>
          <Link000
            href="/collections"
            className={cn(
              "py-1 transition-colors",
              useLightText ? "text-ivory" : "text-soft-black"
            )}
          >
            Collections
          </Link000>
          <Link000
            href="/shop?category=Earrings"
            className={cn(
              "py-1 transition-colors",
              useLightText ? "text-ivory" : "text-soft-black"
            )}
          >
            Earrings
          </Link000>
          <Link000
            href="/shop?category=Necklaces"
            className={cn(
              "py-1 transition-colors",
              useLightText ? "text-ivory" : "text-soft-black"
            )}
          >
            Necklaces
          </Link000>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={cn(
              "p-1.5 -ml-1.5 transition-colors",
              useLightText ? "text-ivory" : "text-soft-black"
            )}
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search EELA"
            className={cn(
              "p-1.5 transition-colors",
              useLightText ? "text-ivory" : "text-soft-black"
            )}
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Center Brand Wordmark */}
        <Link
          href="/"
          aria-label="EELA Home"
          className={cn(
            "font-serif text-2xl sm:text-[28px] tracking-[0.38em] font-normal uppercase transition-colors pl-[0.38em]",
            useLightText ? "text-ivory" : "text-soft-black"
          )}
        >
          EELA
        </Link>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <SoundToggle light={useLightText} className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className={cn(
              "hidden lg:inline-flex items-center gap-1.5 text-[12px] tracking-[0.14em] uppercase transition-colors cursor-pointer",
              useLightText
                ? "text-ivory hover:text-champagne"
                : "text-soft-black hover:text-gold"
            )}
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </button>

          <Link
            href="/account"
            aria-label="Account"
            className={cn(
              "hidden sm:inline-flex items-center transition-colors",
              useLightText
                ? "text-ivory hover:text-champagne"
                : "text-soft-black hover:text-gold"
            )}
          >
            <User className="w-4 h-4 stroke-[1.5]" />
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className={cn(
              "relative inline-flex items-center transition-colors",
              useLightText
                ? "text-ivory hover:text-champagne"
                : "text-soft-black hover:text-gold"
            )}
          >
            <Heart className="w-4 h-4 stroke-[1.5]" />
            {mounted && wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-ivory text-[9px] flex items-center justify-center font-medium">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            id="eela-bag-button"
            type="button"
            onClick={() => {
              clearBagConfirmation();
              setCartOpen(true);
            }}
            aria-label="Open shopping bag"
            className={cn(
              "relative inline-flex items-center gap-1.5 transition-colors cursor-pointer",
              useLightText
                ? "text-ivory hover:text-champagne"
                : "text-soft-black hover:text-gold"
            )}
          >
            <span
              id="eela-bag-ripple"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full border border-gold opacity-0"
            />
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[11px] tracking-[0.12em] uppercase hidden sm:inline-flex items-center gap-1">
              <span>Bag</span>
              <span>(</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={mounted ? cartCount : 0}
                  initial={{ y: -5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-block tabular-nums"
                >
                  {mounted ? cartCount : 0}
                </motion.span>
              </AnimatePresence>
              <span>)</span>
            </span>
            {mounted && cartCount > 0 && (
              <span className="sm:hidden absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-espresso text-ivory text-[9px] flex items-center justify-center font-medium">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Minimal Navbar Bag Confirmation */}
      <AnimatePresence>
        {bagConfirmation && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-5 sm:right-8 lg:right-12 top-full mt-2 z-50 bg-ivory border border-champagne/80 shadow-[0_16px_36px_-10px_rgba(48,37,31,0.2)] px-4 py-2.5 flex items-center gap-4"
          >
            <div>
              <p className="text-[9px] tracking-[0.24em] uppercase text-gold">
                Added to your bag
              </p>
              <p className="font-serif text-sm text-soft-black">
                {bagConfirmation.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                clearBagConfirmation();
                setCartOpen(true);
              }}
              className="text-[10px] tracking-[0.18em] uppercase text-espresso border-b border-espresso/40 hover:border-espresso cursor-pointer"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-ivory border-b border-border shadow-[0_24px_48px_-12px_rgba(48,37,31,0.12)]"
          >
            <div className="mx-auto max-w-[1440px] px-12 py-10 grid grid-cols-12 gap-8">
              <div className="col-span-3 space-y-4">
                <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                  By Category
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/shop"
                      className="text-soft-black hover:text-gold transition-colors font-medium"
                    >
                      View All Jewellery
                    </Link>
                  </li>
                  {CATEGORY_TILES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/shop?category=${encodeURIComponent(cat.name)}`}
                        className="text-soft-black/80 hover:text-soft-black transition-colors"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/shop?category=Jewellery%20Sets"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Jewellery Sets
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-3 space-y-4">
                <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                  Curated Edits
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/shop?filter=new"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?filter=bestseller"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Bestsellers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?filter=everyday"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Everyday Jewellery
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?filter=statement"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Statement Jewellery
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/gift-hamper"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Custom Gift Hamper
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?filter=gift"
                      className="text-soft-black/80 hover:text-soft-black transition-colors"
                    >
                      Gift Collections
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-6 grid grid-cols-2 gap-6">
                {COLLECTIONS.slice(0, 2).map((col) => (
                  <Link
                    key={col.id}
                    href={`/collections?edit=${col.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream mb-3">
                      <Image
                        src={col.image}
                        alt={col.title}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-serif text-lg text-soft-black">
                          {col.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {col.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-espresso/60 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-ivory flex flex-col lg:hidden overflow-y-auto"
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-border">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 -ml-1.5 text-soft-black"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
              <span className="font-serif text-2xl tracking-[0.38em] uppercase pl-[0.38em]">
                EELA
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCartOpen(true);
                }}
                aria-label="Open bag"
                className="relative p-1.5 text-soft-black"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 space-y-8">
              <div className="space-y-4">
                <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                  Explore
                </p>
                <div className="flex flex-col space-y-3 font-serif text-3xl text-soft-black">
                  <Link href="/shop" onClick={() => setMobileOpen(false)}>
                    Shop All
                  </Link>
                  <Link href="/collections" onClick={() => setMobileOpen(false)}>
                    Collections
                  </Link>
                  <Link href="/gift-hamper" onClick={() => setMobileOpen(false)}>
                    Gift Hamper
                  </Link>
                  <Link
                    href="/shop?category=Earrings"
                    onClick={() => setMobileOpen(false)}
                  >
                    Earrings
                  </Link>
                  <Link
                    href="/shop?category=Necklaces"
                    onClick={() => setMobileOpen(false)}
                  >
                    Necklaces
                  </Link>
                  <Link
                    href="/shop?category=Bracelets"
                    onClick={() => setMobileOpen(false)}
                  >
                    Bracelets
                  </Link>
                  <Link
                    href="/shop?category=Rings"
                    onClick={() => setMobileOpen(false)}
                  >
                    Rings
                  </Link>
                  <Link
                    href="/shop?category=Hand%20Accessories"
                    onClick={() => setMobileOpen(false)}
                  >
                    Hand Accessories
                  </Link>
                </div>
              </div>

              <div className="border-t border-border pt-6 space-y-3 text-sm tracking-[0.12em] uppercase">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-soft-black/80"
                >
                  About EELA
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-soft-black/80"
                >
                  Wishlist ({mounted ? wishlistCount : 0})
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-soft-black/80"
                >
                  Account
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-soft-black/80"
                >
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
