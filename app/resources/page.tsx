import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ResourcesHubView from "@/components/resources/ResourcesHubView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("resources", {
    title: "Technical Resources, Datasheets & Videos | AWC",
    description:
      "Download product datasheets, CAD documentation, and watch instructional lifting equipment videos.",
    path: "/resources",
  });
}

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
      />

      <ResourcesHubView />
    </main>
  );
}
