"use client";

import { useEffect, useState } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { API_BASE } from "@/lib/api";

interface CmsSectionData {
  slug: string;
  label?: string | null;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
}

interface CmsLegalPageClientProps {
  slug: string;
  defaultBreadcrumbLabel: string;
}

export default function CmsLegalPageClient({
  slug,
  defaultBreadcrumbLabel,
}: CmsLegalPageClientProps) {
  const [section, setSection] = useState<CmsSectionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/v1/cms/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active) return;
        if (json?.status === "success" && json?.data) {
          setSection(json.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const title = section?.title || defaultBreadcrumbLabel;

  return (
    <main className="min-h-screen bg-[#f5f6f7] pb-20">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: title },
            ]}
          />
          {section?.label && (
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#E46A2A]">
              {section.label}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#25282A] sm:text-4xl">
            {section?.title || ""}
          </h1>
          {section?.subtitle && (
            <p className="mt-3 max-w-3xl text-base text-gray-600">
              {section.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6 lg:px-10">
        {loading ? (
          <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <div className="space-y-4 animate-pulse">
              <div className="h-6 w-1/3 rounded bg-gray-200" />
              <div className="h-4 w-full rounded bg-gray-100" />
              <div className="h-4 w-5/6 rounded bg-gray-100" />
              <div className="h-4 w-4/6 rounded bg-gray-100" />
            </div>
          </div>
        ) : section?.description ? (
          <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <div
              className="text-sm leading-relaxed text-gray-700 sm:text-base [&_h1]:mb-4 [&_h1]:mt-8 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-[#25282A] [&_h2]:mb-3 [&_h2]:mt-7 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#25282A] [&_h2:first-child]:mt-0 [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#25282A] [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-1.5 [&_a]:font-medium [&_a]:text-[#E46A2A] [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-[#E46A2A] [&_blockquote]:pl-4 [&_blockquote]:italic [&_strong]:font-semibold [&_strong]:text-[#25282A]"
              dangerouslySetInnerHTML={{ __html: section.description }}
            />
          </article>
        ) : null}
      </div>
    </main>
  );
}

