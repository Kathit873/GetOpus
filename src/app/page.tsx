import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroMarqueeSection } from "@/components/home/IntroMarqueeSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyGetOpusSection } from "@/components/home/WhyGetOpusSection";
import { EngagementFaqSection } from "@/components/home/EngagementFaqSection";
import { StickerPlaygroundSection } from "@/components/home/StickerPlaygroundSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "GetOpus — Your On-Demand Creative Partner",
  description:
    "GetOpus is a managed creative services partner helping businesses, brands, and agencies with YouTube editing, Instagram Reels, carousels, Stories, and social media design.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroMarqueeSection />
      <ServicesSection />
      <WhyGetOpusSection />
      <ProcessSection />
      <EngagementFaqSection />
      <StickerPlaygroundSection />
      <FinalCtaSection />
    </>
  );
}
