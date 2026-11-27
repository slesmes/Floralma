import { BenefitsSection } from "@/components/organisms/BenefitsSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { FinalCtaSection } from "@/components/organisms/FinalCtaSection";
import { GallerySection } from "@/components/organisms/GallerySection";
import { HeroSection } from "@/components/organisms/HeroSection";
import { OriginSection } from "@/components/organisms/OriginSection";
import { ProductsSection } from "@/components/organisms/ProductsSection";
import { RecognitionsSection } from "@/components/organisms/RecognitionsSection";
import { StorySection } from "@/components/organisms/StorySection";

export function HomeTemplate() {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <ProductsSection />
      <ExperienceSection />
      <StorySection />
      <GallerySection />
      <RecognitionsSection />
      <BenefitsSection />
      <FinalCtaSection />
    </>
  );
}
