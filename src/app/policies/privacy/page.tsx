import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout eyebrow="Legal" title="Privacy Policy">
      <p>
        EELA respects your privacy. This demonstration storefront stores your
        shopping bag, wishlist, and recently viewed items locally in your
        browser via localStorage.
      </p>
      <p>
        We do not collect or store raw payment card details. When live
        checkout is enabled, payments are processed directly through
        PCI-compliant providers such as Razorpay.
      </p>
    </PolicyLayout>
  );
}
