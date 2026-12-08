import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "./globals.css";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchOverlay } from "@/components/navigation/SearchOverlay";
import { GlobalSoundListener } from "@/components/audio/GlobalSoundListener";
import { LivePurchaseToast } from "@/components/conversion/LivePurchaseToast";
import { StickyOfferCountdown } from "@/components/conversion/StickyOfferCountdown";

export const metadata: Metadata = {
  metadataBase: new URL("https://eela-jewellery.example"),
  title: {
    default: "EELA | Elegance in Every Detail — Modern Women's Jewellery",
    template: "%s | EELA Jewellery",
  },
  description:
    "Discover EELA: understated luxury women's jewellery—sculpted earrings, fluid necklaces, stacking rings, bracelets, and hand accessories crafted for everyday elegance.",
  openGraph: {
    title: "EELA — Modern Luxury Women's Jewellery",
    description:
      "Elegance in every detail. Discover timeless everyday and statement jewellery.",
    type: "website",
    locale: "en_IN",
    siteName: "EELA",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-ivory text-soft-black">
        <GlobalSoundListener />
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <LivePurchaseToast />
        <StickyOfferCountdown />
      </body>
    </html>
  );
}
