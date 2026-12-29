import type { Metadata } from "next";
import { Suspense } from "react";
import CmsLegalPageClient from "@/components/legal/CmsLegalPageClient";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("privacy_policy", {
    title: "Privacy Policy | AWC",
    description:
      "Learn how AWC collects, uses, and protects your business and personal information.",
    path: "/privacy-policy",
  });
}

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

