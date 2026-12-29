import { Suspense } from "react";
import { redirect } from "next/navigation";

async function OrderRedirectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.ReactNode> {
  const { id } = await params;
  redirect(`/checkout/thank-you?order=${encodeURIComponent(id)}`);
  return null;
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <OrderRedirectContent params={params} />
      </Suspense>
    </main>
  );
}
