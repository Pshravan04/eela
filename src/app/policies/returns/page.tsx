import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Returns & Exchanges",
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout eyebrow="Customer Care" title="Returns & Exchanges">
      <p>
        We want you to love every EELA piece you welcome into your collection.
        If something isn&apos;t quite right, you may request a return or
        exchange within 14 days of delivery.
      </p>
      <h2 className="font-serif text-2xl text-soft-black pt-2">Eligibility</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Items must be unworn, in original condition, and accompanied by the
          EELA linen keepsake box and pouch.
        </li>
        <li>
          For hygiene reasons, earrings are eligible only if the tamper-evident
          seal remains unbroken.
        </li>
      </ul>
      <p className="text-xs text-muted-foreground pt-4">
        Note: Policy details shown are demonstration guidelines for this
        storefront.
      </p>
    </PolicyLayout>
  );
}
