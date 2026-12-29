import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("about", {
    title: "About AWC | Industrial Lifting & Engineering Partner",
    description:
      "Learn about AWC, our engineering-led approach, OEM brand partnerships, and 24/7 field support for industrial lifting systems.",
    path: "/about",
  });
}
import AboutStorySection from "@/components/about/AboutStorySection";
import AboutStatsSection from "@/components/about/AboutStatsSection";
import AboutPillarsSection from "@/components/about/AboutPillarsSection";
import TrustCapabilitySection from "@/components/home/TrustCapabilitySection";
import ContactSection from "@/components/home/ContactSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">

      <AboutHeroSection />
      <AboutStorySection />
      <AboutStatsSection />
      <AboutPillarsSection />
      <TrustCapabilitySection />
      <ContactSection />
    </main>
  );
}
