import { HeroSection } from "@/components/hero/HeroSection";
import { FeaturedCollectionSection } from "@/components/products/FeaturedCollectionSection";
import { CategorySection } from "@/components/collections/CategorySection";
import { BestsellersCarousel } from "@/components/products/BestsellersCarousel";
import { GiftHamperBanner } from "@/components/gift/GiftHamperBanner";
import { EditorialCampaignSection } from "@/components/editorial/EditorialCampaignSection";
import { TestimonialsSection } from "@/components/editorial/TestimonialsSection";
import { InstagramGallerySection } from "@/components/editorial/InstagramGallerySection";
import { NewsletterSection } from "@/components/editorial/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollectionSection />
      <CategorySection />
      <BestsellersCarousel />
      <GiftHamperBanner />
      <EditorialCampaignSection />
      <TestimonialsSection />
      <InstagramGallerySection />
      <NewsletterSection />
    </>
  );
}
