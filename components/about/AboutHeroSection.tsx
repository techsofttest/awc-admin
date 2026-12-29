"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface AboutHeroData {
  label: string | null;
  title: string | null;
  subtitle: string | null;
  cta_text: string | null;
  cta_link: string | null;
  media_url: string | null;
  extra_data?: {
    secondary_cta_text?: string;
    secondary_cta_link?: string;
  } | null;
}

export default function AboutHeroSection() {
  const [section, setSection] = useState<AboutHeroData | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/cms/about_hero`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data) return;
        setSection(payload.data as AboutHeroData);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  if (!section) {
    return null;
  }

  const title = section.title || "";
  const ctaText = section.cta_text || "";
  const ctaLink = section.cta_link || "/products";
  const secondaryCtaText = section.extra_data?.secondary_cta_text || "";
  const secondaryCtaLink = section.extra_data?.secondary_cta_link || "/services";
  const bgUrl = resolveMediaUrl(section.media_url);

  return (
    <section className="relative overflow-hidden bg-[#F4F2ED] text-[#25282A]">
      {bgUrl && (
        <img
          src={bgUrl}
          alt={title || "About AWC"}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          {title && (
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
              {title}
            </h1>
          )}

          {(ctaText || secondaryCtaText) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {ctaText && (
                <Button
                  href={ctaLink}
                  variant="primary"
                  color="orange"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" />}
                  iconPosition="right"
                >
                  {ctaText}
                </Button>
              )}
              {secondaryCtaText && (
                <Button
                  href={secondaryCtaLink}
                  variant="secondary"
                  color="dark"
                  size="md"
                >
                  {secondaryCtaText}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
