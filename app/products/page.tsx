import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductsListingView from "@/components/products/listing/ProductsListingView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("products", {
    title: "Industrial Lifting Equipment & Crane Products | AWC",
    description:
      "Browse hoists, end trucks, overhead bridge cranes, gantry cranes, and crane automation controls from leading global OEM brands.",
    path: "/products",
  });
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
      />

      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ProductsListingView />
      </Suspense>
    </main>
  );
}
