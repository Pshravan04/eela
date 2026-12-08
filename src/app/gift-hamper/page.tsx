import type { Metadata } from "next";
import { GiftHamperStudio } from "@/components/gift/GiftHamperStudio";

export const metadata: Metadata = {
  title: "Curate a Custom Gift Hamper",
  description:
    "Select your favourite EELA earrings, necklaces, rings, and bracelets to create a bespoke luxury jewellery gift hamper.",
};

export default function GiftHamperPage() {
  return <GiftHamperStudio />;
}
