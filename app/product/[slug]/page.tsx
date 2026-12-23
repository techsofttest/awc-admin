import { Suspense } from "react";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";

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
