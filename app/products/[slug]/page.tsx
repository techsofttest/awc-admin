import type { Metadata } from "next";
import { Suspense } from "react";
import CategoryProductsView from "@/components/products/category/CategoryProductsView";
import { fetchCategoryMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return fetchCategoryMetadata(slug);
}

async function CategoryProductsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <CategoryProductsView categorySlug={slug} />;
}

export default function CategoryProductsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <CategoryProductsContent params={params} />
      </Suspense>
    </main>
  );
}
