import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping Policy",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout eyebrow="Customer Care" title="Shipping Information">
      <p>
        All EELA orders are dispatched from our Mumbai studio within 1–2
        business days. Every parcel is insured until delivery.
      </p>
      <h2 className="font-serif text-2xl text-soft-black pt-2">
        Domestic Shipping (India)
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Orders above ₹1,999:</strong> Complimentary insured
          shipping across serviceable Indian PIN codes.
        </li>
        <li>
          <strong>Orders below ₹1,999:</strong> Standard shipping fee of ₹149.
        </li>
        <li>
          <strong>Estimated Delivery:</strong> 2–4 business days for metro
          cities; 4–7 business days for other locations.
        </li>
      </ul>
      <p className="text-xs text-muted-foreground pt-4">
        Note: Policy details shown are demonstration guidelines for this
        storefront.
      </p>
    </PolicyLayout>
  );
}
