import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ServiceQuoteForm from "@/components/services/ServiceQuoteForm";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("services_quote", {
    title: "Request a Quote (RFQ) | AWC Engineering Desk",
    description:
      "Submit specifications for overhead cranes, hoists, replacement parts, or field service and receive a tailored engineering quote.",
    path: "/services/quote",
  });
}

export default function ServiceQuotePage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Request Quote" },
        ]}
      />

      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ServiceQuoteForm />
      </Suspense>
    </main>
  );
}
