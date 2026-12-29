import type { Metadata } from "next";
import { Suspense } from "react";
import CmsLegalPageClient from "@/components/legal/CmsLegalPageClient";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("terms_and_conditions", {
    title: "Terms & Conditions | AWC",
    description:
      "Review the general terms and conditions of sale, service, and website use for AWC.",
    path: "/terms-and-conditions",
  });
}

export default function TermsAndConditionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f6f7]" />}>
      <CmsLegalPageClient
        slug="terms_and_conditions"
        defaultBreadcrumbLabel="Terms & Conditions"
      />
    </Suspense>
  );
}

