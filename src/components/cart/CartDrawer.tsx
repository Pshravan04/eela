"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { formatINR, FREE_SHIPPING_THRESHOLD } from "@/lib/format";
import { useHydrated } from "@/hooks/useHydrated";

export function CartDrawer() {
  const mounted = useHydrated();
  const [codeInput, setCodeInput] = useState("");
  const [codeFeedback, setCodeFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  const isCartOpen = useEelaStore((s) => s.isCartOpen);
  const setCartOpen = useEelaStore((s) => s.setCartOpen);
  const cart = useEelaStore((s) => s.cart);
  const updateQuantity = useEelaStore((s) => s.updateQuantity);
  const removeFromCart = useEelaStore((s) => s.removeFromCart);
  const discountCode = useEelaStore((s) => s.discountCode);
  const applyDiscountCode = useEelaStore((s) => s.applyDiscountCode);
  const clearDiscountCode = useEelaStore((s) => s.clearDiscountCode);
  const getSubtotal = useEelaStore((s) => s.getSubtotal);
  const getDiscountAmount = useEelaStore((s) => s.getDiscountAmount);
  const getShippingFee = useEelaStore((s) => s.getShippingFee);
  const getGrandTotal = useEelaStore((s) => s.getGrandTotal);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingFee();
  const grandTotal = getGrandTotal();
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - (subtotal - discount)
  );
  const progressPercent = Math.min(
    100,
    ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(codeInput);
    setCodeFeedback(res);
    if (res.valid) setCodeInput("");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-soft-black/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[440px] bg-ivory border-l border-border flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 stroke-[1.5] text-espresso" />
                <h2 className="font-serif text-2xl tracking-wide text-soft-black">
                  Your Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 text-soft-black/70 hover:text-soft-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-cream/70 border-b border-border">
                <p className="text-xs text-espresso mb-2">
                  {remainingForFreeShipping === 0
                    ? "You have unlocked complimentary insured shipping."
                    : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
                </p>
                <div className="h-[2px] w-full bg-border overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-5">
                    <ShoppingBag className="w-5 h-5 stroke-[1.4] text-espresso/70" />
                  </div>
                  <p className="font-serif text-2xl text-soft-black mb-2">
                    Your bag is currently empty.
                  </p>
                  <p className="text-sm text-muted-foreground max-w-[260px] mb-8">
                    Discover pieces crafted to become part of your everyday story.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase hover:bg-soft-black transition-colors"
                  >
                    Explore Collection
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantName}`}
                      className="py-5 first:pt-0 flex gap-4"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="relative w-20 h-24 bg-cream shrink-0 overflow-hidden"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-serif text-lg text-soft-black hover:text-gold transition-colors truncate"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(item.productId, item.variantName)
                              }
                              aria-label={`Remove ${item.name}`}
                              className="text-muted-foreground hover:text-soft-black transition-colors p-0.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                            </button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.variantName}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-border bg-ivory">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantName,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-soft-black/70 hover:text-soft-black cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantName,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-soft-black/70 hover:text-soft-black cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm text-soft-black">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer / Summary */}
            {cart.length > 0 && (
              <div className="border-t border-border bg-cream/40 px-6 py-5 space-y-4">
                <form onSubmit={handleApplyCode} className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder={
                      discountCode
                        ? `Applied: ${discountCode}`
                        : "Privilege code (e.g. EELA10)"
                    }
                    className="flex-1 bg-ivory border border-border px-3 py-2 text-xs text-soft-black placeholder:text-muted-foreground focus:outline-none focus:border-gold"
                  />
                  {discountCode ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearDiscountCode();
                        setCodeFeedback(null);
                      }}
                      className="px-3 py-2 border border-border text-[10px] tracking-[0.15em] uppercase text-soft-black hover:bg-cream cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-4 py-2 border border-espresso text-[10px] tracking-[0.15em] uppercase text-espresso hover:bg-espresso hover:text-ivory transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  )}
                </form>
                {codeFeedback && (
                  <p
                    className={`text-[11px] ${
                      codeFeedback.valid ? "text-espresso" : "text-destructive"
                    }`}
                  >
                    {codeFeedback.message}
                  </p>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-espresso">
                      <span>Privilege ({discountCode})</span>
                      <span>−{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? "Complimentary" : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-soft-black font-medium pt-2 border-t border-border">
                    <span>Estimated Total</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="py-3 text-center border border-espresso text-espresso text-[11px] tracking-[0.18em] uppercase hover:bg-cream transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="py-3 text-center bg-espresso text-ivory text-[11px] tracking-[0.18em] uppercase hover:bg-soft-black transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
