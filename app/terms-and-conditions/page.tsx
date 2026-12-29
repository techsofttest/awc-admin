import { Suspense } from "react";
import CmsLegalPageClient from "@/components/legal/CmsLegalPageClient";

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

