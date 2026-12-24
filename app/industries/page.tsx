"use client";

import { useEffect, useState } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import IndustriesHeader from "@/components/industries/IndustriesHeader";
import IndustryCard, { DbIndustryItem } from "@/components/industries/IndustryCard";
import IndustriesCtaBanner from "@/components/industries/IndustriesCtaBanner";
import { API_BASE } from "@/lib/api";

export default function IndustriesPage() {
  const [industries, setIndustries] = useState<DbIndustryItem[]>([]);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/industries`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !Array.isArray(payload?.data)) return;
        setIndustries(payload.data as DbIndustryItem[]);
      })
      .catch(() => {
        // Leave blank if nothing is fetched from DB
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        <IndustriesHeader />

        {industries.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <IndustryCard
                key={industry.id ?? industry.title}
                industry={industry}
                index={index}
              />
            ))}
          </div>
        )}

        <IndustriesCtaBanner />
      </section>
    </main>
  );
}
