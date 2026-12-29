"use client";

import { useEffect, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { API_BASE } from "@/lib/api";

interface AboutStoryData {
  label: string | null;
  title: string | null;
  description: string | null;
}

type AboutStorySectionProps = {
  heading?: string;
  paragraphs?: string[];
};

export default function AboutStorySection({
  heading,
  paragraphs,
}: AboutStorySectionProps) {
  const [section, setSection] = useState<AboutStoryData | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/cms/about_story`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data) return;
        setSection(payload.data as AboutStoryData);
      })
      .catch (() => { });

  return () => {
    active = false;
  };
}, []);

if (!section && !paragraphs) {
  return null;
}

const label = section?.label || "";
const resolvedHeading = heading || section?.title || "";
const rawDescription = section?.description || "";
const isHtmlDescription = !paragraphs && /<[a-z][\s\S]*>/i.test(rawDescription);
const resolvedParagraphs =
  paragraphs ||
      (!isHtmlDescription && rawDescription
        ? rawDescription
          .split(/\r?\n\r?\n|\r?\n/)
          .map((p) => p.trim())
          .filter(Boolean)
        : []);

return (
  <section className="bg-white py-14 lg:py-20">
    <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
      <div className="mx-auto max-w-4xl text-left">
        {label && <SectionLabel className="mb-3">{label}</SectionLabel>}

        {resolvedHeading && (
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl lg:text-4xl">
            {resolvedHeading}
          </h2>
        )}

            {isHtmlDescription ? (
              <div
                className="mt-8 space-y-5 text-sm leading-7 text-[#25282A]/80 sm:text-base sm:leading-8 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#25282A] [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#25282A] [&_p:first-child]:text-base [&_p:first-child]:font-medium [&_p:first-child]:leading-8 [&_p:first-child]:text-[#25282A] sm:[&_p:first-child]:text-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#E46A2A] [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: rawDescription }}
              />
            ) : (
              resolvedParagraphs.length > 0 && (
                <div className="mt-8">
                  <div className="space-y-5 text-sm leading-7 text-[#25282A]/80 sm:text-base sm:leading-8">
                    {resolvedParagraphs.map((text, index) => (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? "text-base font-medium leading-8 text-[#25282A] sm:text-lg"
                            : ""
                        }
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              )
            )}
        </div>
    </div>
  </section>
);
}
