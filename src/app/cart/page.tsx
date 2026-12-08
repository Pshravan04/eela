"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { formatINR, FREE_SHIPPING_THRESHOLD } from "@/lib/format";
import { useHydrated } from "@/hooks/useHydrated";

export default function CartPage() {
  const mounted = useHydrated();
  const [codeInput, setCodeInput] = useState("");
  const [codeMsg, setCodeMsg] = useState<{ valid: boolean; message: string } | null>(
    null
  );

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

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-20">
        <div className="h-10 w-48 bg-cream animate-pulse mb-8" />
        <div className="h-64 bg-cream animate-pulse" />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingFee();
  const total = getGrandTotal();

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(codeInput);
    setCodeMsg(res);
    if (res.valid) setCodeInput("");
  };

  return (
    <div className="bg-ivory min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light mb-10">
          Shopping Bag
        </h1>

        {cart.length === 0 ? (
          <div className="border border-border bg-cream/40 py-20 px-6 text-center space-y-5">
            <ShoppingBag className="w-8 h-8 stroke-[1.3] mx-auto text-espresso/60" />
            <h2 className="font-serif text-3xl text-soft-black font-light">
              Your bag is empty.
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Explore our curated collection of earrings, necklaces, rings, and
              hand accessories.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase hover:bg-soft-black transition-colors"
            >
              Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Items Table */}
            <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantName}`}
                  className="py-6 flex gap-5 sm:gap-7"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative w-24 sm:w-28 aspect-[4/5] bg-cream shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif text-xl sm:text-2xl text-soft-black hover:text-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1">
                          Finish / Size: {item.variantName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Unit price: {formatINR(item.price)}
                        </p>
                      </div>
                      <p className="text-base text-soft-black font-medium">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="inline-flex items-center border border-border">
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
                          className="w-8 h-8 flex items-center justify-center hover:bg-cream cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-9 text-center text-xs">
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
                          className="w-8 h-8 flex items-center justify-center hover:bg-cream cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.variantName)
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-soft-black cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-cream/60 border border-border p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-2xl text-soft-black font-light">
                  Order Summary
                </h2>

                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder={
                      discountCode ? `Applied: ${discountCode}` : "Privilege code"
                    }
                    className="flex-1 bg-ivory border border-border px-3 py-2.5 text-xs focus:outline-none focus:border-gold"
                  />
                  {discountCode ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearDiscountCode();
                        setCodeMsg(null);
                      }}
                      className="px-4 py-2 border border-border text-[10px] tracking-[0.16em] uppercase cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-4 py-2 border border-espresso text-[10px] tracking-[0.16em] uppercase hover:bg-espresso hover:text-ivory transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  )}
                </form>
                {codeMsg && (
                  <p
                    className={`text-xs ${
                      codeMsg.valid ? "text-espresso" : "text-destructive"
                    }`}
                  >
                    {codeMsg.message}
                  </p>
                )}

                <div className="space-y-3 text-sm border-t border-border pt-4">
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
                  <p className="text-[11px] text-muted-foreground">
                    Complimentary shipping on orders above{" "}
                    {formatINR(FREE_SHIPPING_THRESHOLD)}.
                  </p>
                  <div className="flex justify-between text-base font-medium text-soft-black border-t border-border pt-3">
                    <span>Grand Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    href="/checkout"
                    className="block w-full py-3.5 text-center bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                  <Link
                    href="/shop"
                    className="block w-full py-3 text-center border border-border text-soft-black text-[11px] tracking-[0.18em] uppercase hover:bg-cream transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
