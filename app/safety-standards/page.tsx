import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ResourcesHubView from "@/components/resources/ResourcesHubView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("resources", {
    title: "Safety Standards, Datasheets & Resources | AWC",
    description:
      "Download safety standards, product datasheets, CAD documentation, and watch instructional lifting equipment videos.",
    path: "/safety-standards",
  });
}

export default function SafetyStandardsPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Safety Standards" },
        ]}
      />

      <ResourcesHubView />
    </main>
  );
}

