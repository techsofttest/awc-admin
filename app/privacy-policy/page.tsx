import { Suspense } from "react";
import CmsLegalPageClient from "@/components/legal/CmsLegalPageClient";

export default function PrivacyPolicyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f6f7]" />}>
      <CmsLegalPageClient
        slug="privacy_policy"
        defaultBreadcrumbLabel="Privacy Policy"
      />
    </Suspense>
  );
}

