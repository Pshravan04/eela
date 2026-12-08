"use client";

import Link from "next/link";
import { User, Info, Heart, ShoppingBag } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { formatINR } from "@/lib/format";

import { useHydrated } from "@/hooks/useHydrated";

export default function AccountPage() {
  const mounted = useHydrated();
  const wishlistCount = useEelaStore((s) => s.wishlist.length);
  const cartCount = useEelaStore((s) => s.getCartCount());
  const lastOrder = useEelaStore((s) => s.lastOrder);

  return (
    <div className="bg-ivory min-h-[75vh] py-14 sm:py-20">
      <div className="mx-auto max-w-[960px] px-6 space-y-10">
        <div className="space-y-3 border-b border-border pb-8">
          <p className="text-[10px] tracking-[0.26em] uppercase text-gold">
            Member Space
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            Your EELA Account
          </h1>
        </div>

        <div className="border border-champagne bg-cream/70 p-6 flex items-start gap-3.5 text-sm text-espresso">
          <Info className="w-5 h-5 shrink-0 text-gold mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-medium text-soft-black">
              Customer Authentication Integration Point
            </p>
            <p className="text-xs leading-relaxed text-espresso/80">
              Live sign-in, OTP verification, and saved addresses require an
              authentication provider (such as Auth.js, Clerk, or Firebase Auth)
              configured with environment credentials. Meanwhile, your wishlist,
              shopping bag, and development order previews persist locally in
              your browser.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Link
            href="/wishlist"
            className="border border-border bg-cream/30 p-6 space-y-3 hover:border-espresso transition-colors"
          >
            <Heart className="w-5 h-5 stroke-[1.5] text-gold" />
            <h2 className="font-serif text-2xl text-soft-black">Wishlist</h2>
            <p className="text-xs text-muted-foreground">
              {mounted ? `${wishlistCount} saved pieces` : "Loading..."}
            </p>
          </Link>

          <Link
            href="/cart"
            className="border border-border bg-cream/30 p-6 space-y-3 hover:border-espresso transition-colors"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5] text-gold" />
            <h2 className="font-serif text-2xl text-soft-black">
              Shopping Bag
            </h2>
            <p className="text-xs text-muted-foreground">
              {mounted ? `${cartCount} items in bag` : "Loading..."}
            </p>
          </Link>

          <div className="border border-border bg-cream/30 p-6 space-y-3">
            <User className="w-5 h-5 stroke-[1.5] text-gold" />
            <h2 className="font-serif text-2xl text-soft-black">
              Recent Preview
            </h2>
            {mounted && lastOrder ? (
              <div className="text-xs text-espresso/80 space-y-1">
                <p className="font-medium text-soft-black">
                  {lastOrder.orderId}
                </p>
                <p>{formatINR(lastOrder.total)} · Dev Preview</p>
                <Link
                  href="/order-confirmation"
                  className="underline underline-offset-4 inline-block pt-1"
                >
                  View summary
                </Link>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                No recent order previews.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
