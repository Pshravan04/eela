"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Plus, Sparkles, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import type { Product, ProductCategory } from "@/types";
import { formatINR } from "@/lib/format";
import { useEelaStore } from "@/store/useStore";
import { playAddToBagSound, playClickSound, playRevealSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Earrings",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Hand Accessories",
];

const BOX_STYLES = [
  {
    id: "ivory-linen",
    name: "Warm Ivory Linen",
    bgClass: "bg-[#F4EFE6]",
    trayClass: "bg-[#EAE3D5]",
    borderClass: "border-[#D6C1A0]",
    textClass: "text-soft-black",
    ribbonClass: "bg-[#B69A6A]",
  },
  {
    id: "espresso-velvet",
    name: "Deep Espresso Velvet",
    bgClass: "bg-[#30251F]",
    trayClass: "bg-[#241B16]",
    borderClass: "border-[#B69A6A]/60",
    textClass: "text-ivory",
    ribbonClass: "bg-[#D6C1A0]",
  },
  {
    id: "champagne-silk",
    name: "Champagne Silk",
    bgClass: "bg-[#E9DEC9]",
    trayClass: "bg-[#DFD0B5]",
    borderClass: "border-[#B69A6A]",
    textClass: "text-espresso",
    ribbonClass: "bg-[#30251F]",
  },
] as const;

const MAX_ITEMS = 4;

export function GiftHamperStudio() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [selectedItems, setSelectedItems] = useState<Product[]>([
    PRODUCTS[0],
    PRODUCTS[1],
  ]);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const [boxStyleId, setBoxStyleId] =
    useState<(typeof BOX_STYLES)[number]["id"]>("ivory-linen");
  const [giftNote, setGiftNote] = useState("");
  const [isSealed, setIsSealed] = useState(false);

  const addToCart = useEelaStore((s) => s.addToCart);
  const soundEnabled = useEelaStore((s) => s.soundEnabled);

  const boxStyle =
    BOX_STYLES.find((b) => b.id === boxStyleId) ?? BOX_STYLES[0];

  const catalog =
    selectedCategory === "All"
      ? PRODUCTS.filter((p) => p.category !== "Jewellery Sets")
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const subtotal = selectedItems.reduce((sum, p) => sum + p.price, 0);
  const hasBundlePrivilege = selectedItems.length >= 3;
  const privilegeDiscount = hasBundlePrivilege ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - privilegeDiscount;

  const handleTogglePiece = (product: Product) => {
    if (isSealed) setIsSealed(false);
    const exists = selectedItems.some((item) => item.id === product.id);
    if (exists) {
      if (soundEnabled) playClickSound();
      setSelectedItems((prev) => prev.filter((item) => item.id !== product.id));
      return;
    }
    if (selectedItems.length >= MAX_ITEMS) return;
    if (soundEnabled) playAddToBagSound();
    setLastAddedId(product.id);
    setSelectedItems((prev) => [...prev, product]);
    setTimeout(() => setLastAddedId(null), 900);
  };

  const handleCreateHamper = () => {
    if (selectedItems.length === 0) return;
    setIsSealed(true);
    if (soundEnabled) playRevealSound();

    // Add each selected piece to the persistent bag with hamper context
    setTimeout(() => {
      selectedItems.forEach((product) => {
        addToCart(
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images[0],
            variantName: `Hamper (${boxStyle.name})`,
          },
          1
        );
      });
    }, 1050);
  };

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 space-y-12">
        {/* Header */}
        <div className="max-w-2xl space-y-3 border-b border-border pb-8">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
            Bespoke Gifting · The Atelier Box
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-black font-light">
            Curate Your Gift Hamper.
          </h1>
          <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
            Select up to {MAX_ITEMS} EELA pieces to watch them settle into your
            keepsake box. Curate 3 or more pieces to unlock a complimentary 10%
            hamper privilege.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Jewellery Selection Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase border transition-colors cursor-pointer",
                    selectedCategory === cat
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-transparent text-soft-black/75 border-border hover:border-espresso"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              {catalog.map((product) => {
                const isSelected = selectedItems.some(
                  (p) => p.id === product.id
                );
                const isFull = selectedItems.length >= MAX_ITEMS && !isSelected;

                return (
                  <div
                    key={product.id}
                    className={cn(
                      "group border transition-all duration-300 bg-cream/30 flex flex-col",
                      isSelected
                        ? "border-espresso shadow-sm"
                        : "border-border hover:border-champagne"
                    )}
                  >
                    <div className="relative aspect-[4/5] bg-cream overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 45vw, 220px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {isSelected && (
                        <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-espresso text-ivory flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="font-serif text-base text-soft-black leading-snug truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isFull}
                        onClick={() => handleTogglePiece(product)}
                        className={cn(
                          "w-full py-2 text-[10px] tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer",
                          isSelected
                            ? "bg-espresso text-ivory hover:bg-soft-black"
                            : isFull
                            ? "bg-muted text-muted-foreground cursor-not-allowed"
                            : "border border-espresso/40 text-espresso hover:bg-espresso hover:text-ivory"
                        )}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3 h-3" /> In Box
                          </>
                        ) : isFull ? (
                          "Box Full"
                        ) : (
                          <>
                            <Plus className="w-3 h-3" /> Add to Box
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Animated Keepsake Gift Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="border border-border bg-cream/40 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-gold stroke-[1.5]" />
                  <h2 className="font-serif text-2xl text-soft-black font-light">
                    Your Keepsake Box
                  </h2>
                </div>
                <span className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                  {selectedItems.length} / {MAX_ITEMS} Pieces
                </span>
              </div>

              {/* Animated 3D-Perspective Gift Box Stage */}
              <div
                className="relative py-4"
                style={{ perspective: "1100px" }}
              >
                {/* Box Body & Suede Tray */}
                <div
                  className={cn(
                    "relative rounded-sm border p-5 transition-colors duration-500 shadow-[0_24px_48px_-16px_rgba(48,37,31,0.22)] overflow-hidden",
                    boxStyle.bgClass,
                    boxStyle.borderClass,
                    boxStyle.textClass
                  )}
                >
                  {/* Top Lid Strip (animates closed when sealed!) */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isSealed ? "100%" : "22px",
                      opacity: isSealed ? 0.98 : 1,
                    }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "absolute inset-x-0 top-0 z-20 flex flex-col items-center justify-center border-b pointer-events-none",
                      boxStyle.bgClass,
                      boxStyle.borderClass
                    )}
                  >
                    {isSealed ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        className="text-center space-y-3 px-6"
                      >
                        <span className="font-serif text-3xl tracking-[0.36em] uppercase pl-[0.36em]">
                          EELA
                        </span>
                        <p className="text-[10px] tracking-[0.26em] uppercase opacity-75">
                          Express Enormous Love &amp; Affection
                        </p>
                        {/* Satin Ribbon Cross */}
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: 0.45, duration: 0.6 }}
                          className={cn("h-1.5 w-44 mx-auto", boxStyle.ribbonClass)}
                        />
                        <p className="text-xs italic opacity-85 pt-1">
                          Hamper sealed &amp; added to your bag
                        </p>
                      </motion.div>
                    ) : (
                      <span className="text-[9px] tracking-[0.34em] uppercase opacity-65">
                        EELA · Keepsake Tray
                      </span>
                    )}
                  </motion.div>

                  {/* 4 Velvet/Suede Slots Inside the Box */}
                  <div
                    className={cn(
                      "mt-5 p-3.5 grid grid-cols-2 gap-3 rounded-sm transition-colors duration-500",
                      boxStyle.trayClass
                    )}
                  >
                    {Array.from({ length: MAX_ITEMS }).map((_, slotIdx) => {
                      const item = selectedItems[slotIdx];
                      const isJustAdded = item && item.id === lastAddedId;

                      return (
                        <div
                          key={slotIdx}
                          className={cn(
                            "relative aspect-[4/4.3] border border-dashed flex items-center justify-center overflow-hidden transition-colors",
                            item
                              ? "border-transparent bg-ivory/95"
                              : "border-current/20"
                          )}
                        >
                          <AnimatePresence mode="popLayout">
                            {item ? (
                              <motion.div
                                key={item.id}
                                initial={{
                                  y: -90,
                                  scale: 1.2,
                                  opacity: 0,
                                  rotate: -4,
                                }}
                                animate={{
                                  y: 0,
                                  scale: 1,
                                  opacity: 1,
                                  rotate: 0,
                                }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 220,
                                  damping: 20,
                                }}
                                className="relative w-full h-full group"
                              >
                                <Image
                                  src={item.images[0]}
                                  alt={item.name}
                                  fill
                                  sizes="160px"
                                  className="object-cover"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-soft-black/80 via-soft-black/30 to-transparent p-2">
                                  <p className="text-[10px] text-ivory font-medium truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-[9px] text-champagne">
                                    {formatINR(item.price)}
                                  </p>
                                </div>

                                {isJustAdded && (
                                  <motion.span
                                    initial={{ opacity: 0.9, scale: 0.6 }}
                                    animate={{ opacity: 0, scale: 1.5 }}
                                    transition={{ duration: 0.7 }}
                                    className="pointer-events-none absolute inset-0 border-2 border-champagne"
                                  />
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleTogglePiece(item)}
                                  aria-label={`Remove ${item.name} from box`}
                                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-soft-black/75 text-ivory flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </motion.div>
                            ) : (
                              <span className="text-[9px] tracking-[0.2em] uppercase opacity-45 text-center px-2">
                                Slot 0{slotIdx + 1}
                              </span>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Box Finish Selector */}
              <div className="space-y-2">
                <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  Keepsake Box Finish
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {BOX_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => {
                        setIsSealed(false);
                        setBoxStyleId(style.id);
                      }}
                      className={cn(
                        "py-2 px-2 text-[10px] tracking-[0.1em] uppercase border transition-colors cursor-pointer truncate",
                        boxStyleId === style.id
                          ? "border-espresso bg-espresso text-ivory"
                          : "border-border bg-ivory text-soft-black hover:border-espresso"
                      )}
                    >
                      {style.name.split(" ")[0]} {style.name.split(" ")[1]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Gift Note */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hamper-note"
                  className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                >
                  Complimentary Calligraphy Card (Optional)
                </label>
                <textarea
                  id="hamper-note"
                  rows={2}
                  maxLength={140}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a personal message to accompany your hamper..."
                  className="w-full bg-ivory border border-border px-3 py-2 text-xs text-soft-black placeholder:text-muted-foreground focus:outline-none focus:border-gold resize-none"
                />
              </div>

              {/* Summary & CTA */}
              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Selected Pieces ({selectedItems.length})</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Keepsake Box &amp; Card</span>
                  <span>Complimentary</span>
                </div>
                {hasBundlePrivilege && (
                  <div className="flex justify-between text-espresso">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      3+ Piece Hamper Privilege (10%)
                    </span>
                    <span>−{formatINR(privilegeDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-medium text-soft-black border-t border-border pt-3">
                  <span>Hamper Total</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={handleCreateHamper}
                className="w-full py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black disabled:opacity-40 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4 stroke-[1.5]" />
                {isSealed
                  ? "Hamper Created & Added"
                  : "Create Gift Hamper & Add to Bag"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
