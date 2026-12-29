"use client";

import HeroSection from "@/components/home/HeroSection";
import ProductFinderSection from "@/components/home/ProductFinderSection";
import CategorySection from "@/components/home/CategorySection";
import ProductStorySection from "@/components/home/ProductStorySection";
import TrustCapabilitySection from "@/components/home/TrustCapabilitySection";
import ContactSection from "@/components/home/ContactSection";
import NewsAndUpdatesSection from "@/components/home/NewsAndUpdatesSection";
import { useSearchContext } from "@/context/SearchContext";

export default function HomeClient() {
  const { activeCategory, setActiveCategory } = useSearchContext();

  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <HeroSection />
      <ProductFinderSection />
      <CategorySection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <ProductStorySection />
      <TrustCapabilitySection />
      <ContactSection />
      <NewsAndUpdatesSection />
    </main>
  );
}

