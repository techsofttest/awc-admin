"use client";

import { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Cog,
  Factory,
  LucideIcon,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface PillarItem {
  icon: string;
  title: string;
  description: string;
}

interface TrustCapabilityData {
  label: string | null;
  title: string | null;
  media_url: string | null;
  extra_data: {
    pillars?: PillarItem[];
  } | null;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Factory,
  ShieldCheck,
  Truck,
  Wrench,
  Cog,
  Zap,
  Award,
  CheckCircle2,
};

function renderLabel(label: string) {
  if (label.endsWith(" AWC")) {
    const prefix = label.slice(0, -3);
    return (
      <>
        {prefix}
        <strong className="font-bold text-red-600">AWC</strong>
      </>
    );
  }
  return label;
}

export default function TrustCapabilitySection() {
  const [section, setSection] = useState<TrustCapabilityData | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/cms/trust_capability`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data) return;
        setSection(payload.data as TrustCapabilityData);
      })
      .catch(() => {
        // Leave blank if nothing is fetched from DB
      });

    return () => {
      active = false;
    };
  }, []);

  if (!section) {
    return null;
  }

  const imageUrl = resolveMediaUrl(section.media_url);
  const pillars = section.extra_data?.pillars ?? [];

  return (
    <section className="bg-[#E5E1D8]">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="relative min-h-[600px] overflow-hidden bg-[#25282A]">
            {imageUrl && (
              <img
                src={imageUrl}
                alt={section.title || "Industrial engineering and manufacturing"}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            {/* Subtle dark overlay to dim the image */}
            <div className="pointer-events-none absolute inset-0 bg-black/30" />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-20">
            <Reveal>
              {section.label && (
                <SectionLabel className="mb-4">
                  {renderLabel(section.label)}
                </SectionLabel>
              )}
              {section.title && (
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
                  {section.title}
                </h2>
              )}
            </Reveal>

            {pillars.length > 0 && (
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {pillars.map((pillar, index) => {
                  const IconComponent = ICON_MAP[pillar.icon] || Factory;
                  return (
                    <Reveal
                      key={`${pillar.title}-${index}`}
                      delayMs={(index + 1) * 100}
                      className="h-full"
                    >
                      <div className="h-full rounded-md bg-white p-6">
                        <IconComponent className="h-6 w-6 text-[#E46A2A]" />
                        <h3 className="mt-4 text-lg font-semibold text-[#25282A]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#25282A]">
                          {pillar.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
    </section>
  );
}
