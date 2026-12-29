"use client";

import { useEffect, useState } from "react";
import { API_BASE } from "@/lib/api";

interface StatItem {
  value: string;
  label: string;
}

interface AboutStatsData {
  extra_data?: {
    items?: StatItem[];
  } | null;
}

export default function AboutStatsSection() {
  const [items, setItems] = useState<StatItem[]>([]);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/cms/about_stats`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data) return;
        const data = payload.data as AboutStatsData;
        if (Array.isArray(data.extra_data?.items)) {
          setItems(data.extra_data.items);
        }
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F4F2ED] py-12 lg:py-14">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {
              items.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
                >
                  <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#E46A2A] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#747773] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))
            }
        </div>
      </div>
    </section>
  );
}
