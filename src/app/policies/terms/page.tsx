import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPolicyPage() {
  return (
    <PolicyLayout eyebrow="Legal" title="Terms & Conditions">
      <p>
        Welcome to EELA Jewellery. By browsing this website, you acknowledge
        that all product listings, prices in INR (₹), and studio contact
        details currently displayed are sample demonstration content.
      </p>
      <p>
        Prices and availability are subject to change once live inventory and
        merchant payment gateways are connected.
      </p>
    </PolicyLayout>
  );
}
