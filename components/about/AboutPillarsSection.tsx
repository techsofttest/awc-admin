"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  Cog,
  Factory,
  ShieldCheck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { API_BASE } from "@/lib/api";

interface PillarItem {
  icon?: string;
  title: string;
  description: string;
}

interface AboutPillarsData {
  label: string | null;
  title: string | null;
  extra_data?: {
    items?: PillarItem[];
  } | null;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Factory,
  Wrench,
  ShieldCheck,
  Award,
  Cog,
  Zap,
  Building2,
  CheckCircle2,
};

export default function AboutPillarsSection() {
  const [section, setSection] = useState<AboutPillarsData | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/cms/about_pillars`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data) return;
        setSection(payload.data as AboutPillarsData);
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, []);

  const items = Array.isArray(section?.extra_data?.items)
    ? section.extra_data.items
    : [];

  if (!section || items.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F4F2ED] pb-14 lg:pb-16">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        {(section.label || section.title) && (
          <div className="mb-8 max-w-2xl">
            {section.label && (
              <SectionLabel className="mb-3">{section.label}</SectionLabel>
            )}
            {section.title && (
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A] sm:text-3xl">
                {section.title}
              </h2>
            )}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-3">
            {
              items.map((pillar, idx) => {
                const Icon = (pillar.icon && ICON_MAP[pillar.icon]) || Factory;
                return (
                  <div
                    key={`${pillar.title}-${idx}`}
                    className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#F4F2ED] text-[#E46A2A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#747773]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })
            }
        </div>
      </div>
    </section>
  );
}
