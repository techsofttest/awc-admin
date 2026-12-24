import { Suspense } from "react";
import ServiceDetailClient from "@/components/services/ServiceDetailClient";

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ServiceDetailClient slug={slug} />;
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ServiceDetailContent params={params} />
      </Suspense>
    </main>
  );
}
