"use client";

import { useEffect, useState } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ServicesHeader from "@/components/services/ServicesHeader";
import ServiceCard, { DbServiceItem } from "@/components/services/ServiceCard";
import { API_BASE } from "@/lib/api";

export default function ServicesPage() {
  const [services, setServices] = useState<DbServiceItem[]>([]);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/services`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !Array.isArray(payload?.data)) return;
        setServices(payload.data as DbServiceItem[]);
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
          { label: "Services" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        <ServicesHeader />

        {services.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.id ?? service.number} service={service} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
