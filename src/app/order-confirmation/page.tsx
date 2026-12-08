"use client";

import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { formatINR } from "@/lib/format";
import { useHydrated } from "@/hooks/useHydrated";

export default function OrderConfirmationPage() {
  const mounted = useHydrated();
  const lastOrder = useEelaStore((s) => s.lastOrder);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[800px] px-6 py-24">
        <div className="h-48 bg-cream animate-pulse" />
      </div>
    );
  }

  if (!lastOrder) {
    return (
      <div className="bg-ivory min-h-[70vh] py-24 px-6 text-center space-y-5">
        <h1 className="font-serif text-4xl text-soft-black font-light">
          No recent order found.
        </h1>
        <p className="text-sm text-muted-foreground">
          Explore the EELA collection to begin your order.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[760px] px-6 space-y-8">
        <div className="border border-champagne bg-cream/60 p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-3 text-espresso">
            <CheckCircle2 className="w-6 h-6 stroke-[1.5] text-gold" />
            <span className="text-[11px] tracking-[0.24em] uppercase">
              Development Order Preview · Not Charged
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            Thank you, {lastOrder.customer.fullName.split(" ")[0]}.
          </h1>
          <p className="text-sm text-espresso/80 leading-relaxed">
            Your demonstration order{" "}
            <span className="font-medium text-soft-black">
              {lastOrder.orderId}
            </span>{" "}
            has been recorded locally. Because this is a development preview
            without live payment credentials, no charge was made.
          </p>
        </div>

        <div className="border border-border bg-ivory p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm border-b border-border pb-6">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">
                Shipping To
              </p>
              <p className="text-soft-black font-medium">
                {lastOrder.customer.fullName}
              </p>
              <p className="text-espresso/80">
                {lastOrder.customer.addressLine1}
              </p>
              {lastOrder.customer.addressLine2 && (
                <p className="text-espresso/80">
                  {lastOrder.customer.addressLine2}
                </p>
              )}
              <p className="text-espresso/80">
                {lastOrder.customer.city}, {lastOrder.customer.state}{" "}
                {lastOrder.customer.pinCode}
              </p>
              <p className="text-muted-foreground mt-1">
                +91 {lastOrder.customer.phone}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">
                Order Details
              </p>
              <p className="text-soft-black">Reference: {lastOrder.orderId}</p>
              <p className="text-espresso/80">
                Email: {lastOrder.customer.email}
              </p>
              <p className="text-espresso/80">
                Total: {formatINR(lastOrder.total)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              Pieces
            </p>
            {lastOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.variantName}`}
                className="flex justify-between text-sm"
              >
                <span>
                  {item.name} ({item.variantName}) × {item.quantity}
                </span>
                <span>{formatINR(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors"
          >
            Continue Exploring <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
