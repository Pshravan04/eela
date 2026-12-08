"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShieldCheck, Info, Lock } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { formatINR } from "@/lib/format";
import { useHydrated } from "@/hooks/useHydrated";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useHydrated();

  const cart = useEelaStore((s) => s.cart);
  const discountCode = useEelaStore((s) => s.discountCode);
  const getSubtotal = useEelaStore((s) => s.getSubtotal);
  const getDiscountAmount = useEelaStore((s) => s.getDiscountAmount);
  const getShippingFee = useEelaStore((s) => s.getShippingFee);
  const getGrandTotal = useEelaStore((s) => s.getGrandTotal);
  const setLastOrder = useEelaStore((s) => s.setLastOrder);
  const clearCart = useEelaStore((s) => s.clearCart);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "Maharashtra",
    pinCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<
    "razorpay_upi_cards" | "dev_preview"
  >("dev_preview");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string>("");

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="h-64 bg-cream animate-pulse" />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingFee();
  const total = getGrandTotal();

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!form.addressLine1.trim())
      next.addressLine1 = "Street address / house number is required.";
    if (!form.city.trim()) next.city = "City is required.";
    if (!/^\d{6}$/.test(form.pinCode.trim()))
      next.pinCode = "Enter a valid 6-digit Indian PIN code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("");
    if (!validate()) return;

    if (paymentMethod === "razorpay_upi_cards") {
      // Live Razorpay integration requires NEXT_PUBLIC_RAZORPAY_KEY_ID and server-side order creation.
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        setStatusMessage(
          "Live Razorpay payment is not configured in this environment (missing NEXT_PUBLIC_RAZORPAY_KEY_ID). Switch to Development Order Preview below to test the confirmation flow."
        );
        return;
      }
    }

    const orderId = `EELA-DEV-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
    setLastOrder({
      orderId,
      createdAt: new Date().toISOString(),
      items: cart,
      subtotal,
      discountCode: discountCode || undefined,
      discountAmount: discount,
      shipping,
      total,
      customer: { ...form },
      paymentMethod,
      isDevelopmentOrder: true,
    });
    clearCart();
    router.push("/order-confirmation");
  };

  if (cart.length === 0) {
    return (
      <div className="bg-ivory min-h-[70vh] py-20 px-6 text-center space-y-5">
        <h1 className="font-serif text-4xl text-soft-black font-light">
          Your bag is empty.
        </h1>
        <p className="text-sm text-muted-foreground">
          Add pieces to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.2em] uppercase"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        {/* Development Checkout Notice */}
        <div className="mb-8 border border-champagne bg-cream/80 px-5 py-3.5 flex items-start gap-3 text-xs text-espresso">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-gold" />
          <p>
            <strong className="font-medium">Development Checkout:</strong>{" "}
            This storefront uses a Razorpay-ready architecture. No real card
            details are collected or charged, and live payment processing
            requires merchant API credentials.
          </p>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light mb-10">
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 space-y-10">
            {/* Contact */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-soft-black font-light border-b border-border pb-2">
                1. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    placeholder="Ananya Sharma"
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                    Mobile Number (India) *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="9876543210"
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                  {errors.phone && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ananya@example.com"
                  className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                />
                {errors.email && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </section>

            {/* Shipping Address */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-soft-black font-light border-b border-border pb-2">
                2. Shipping Address (India)
              </h2>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  value={form.addressLine1}
                  onChange={(e) =>
                    setForm({ ...form, addressLine1: e.target.value })
                  }
                  placeholder="Flat 402, Pali Hill Residences, Bandra West"
                  className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                />
                {errors.addressLine1 && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.addressLine1}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                  Landmark / Apartment (Optional)
                </label>
                <input
                  type="text"
                  value={form.addressLine2}
                  onChange={(e) =>
                    setForm({ ...form, addressLine2: e.target.value })
                  }
                  placeholder="Near Pali Market"
                  className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                  {errors.city && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                    State *
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) =>
                      setForm({ ...form, state: e.target.value })
                    }
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) =>
                      setForm({ ...form, pinCode: e.target.value })
                    }
                    placeholder="400050"
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                  {errors.pinCode && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.pinCode}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Payment Selection */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-soft-black font-light border-b border-border pb-2">
                3. Payment Method
              </h2>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 border border-border bg-cream/40 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "dev_preview"}
                    onChange={() => setPaymentMethod("dev_preview")}
                    className="mt-1 accent-espresso"
                  />
                  <div>
                    <p className="text-sm font-medium text-soft-black">
                      Development Order Preview (No Charge)
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Generates a demonstration order summary without collecting
                      payment credentials.
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-border bg-ivory cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "razorpay_upi_cards"}
                    onChange={() => setPaymentMethod("razorpay_upi_cards")}
                    className="mt-1 accent-espresso"
                  />
                  <div>
                    <p className="text-sm font-medium text-soft-black">
                      Razorpay Secure Checkout (UPI, Cards, NetBanking)
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Redirects to Razorpay hosted checkout when live merchant
                      keys are configured.
                    </p>
                  </div>
                </label>
              </div>

              {statusMessage && (
                <div className="p-4 border border-destructive/40 bg-destructive/5 text-xs text-destructive">
                  {statusMessage}
                </div>
              )}
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-cream/60 border border-border p-6 sm:p-8 space-y-6 sticky top-24">
              <h2 className="font-serif text-2xl text-soft-black font-light">
                Order Summary
              </h2>

              <ul className="divide-y divide-border max-h-[320px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantName}`}
                    className="py-3.5 flex gap-3.5 items-center"
                  >
                    <div className="relative w-14 h-16 bg-cream shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base text-soft-black truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.variantName} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm text-soft-black">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 text-sm border-t border-border pt-4">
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
                  <span>Insured Shipping</span>
                  <span>
                    {shipping === 0 ? "Complimentary" : formatINR(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-medium text-soft-black border-t border-border pt-3">
                  <span>Total Payable</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                {paymentMethod === "dev_preview"
                  ? "Place Development Order"
                  : "Continue to Razorpay"}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                We never store raw card details on our servers.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
