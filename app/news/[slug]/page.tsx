import { Suspense } from "react";
import NewsDetailClient from "@/components/news/NewsDetailClient";

async function NewsDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <NewsDetailClient slug={slug} />;
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <NewsDetailContent params={params} />
      </Suspense>
    </main>
  );
}

