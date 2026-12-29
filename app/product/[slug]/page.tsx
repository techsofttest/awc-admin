import type { Metadata } from "next";
import { Suspense } from "react";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";
import { fetchProductMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return fetchProductMetadata(slug);
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductDetailClient slug={slug} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-white text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <ProductDetailContent params={params} />
      </Suspense>
    </main>
  );
}
