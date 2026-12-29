"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { ServiceItem } from "@/types/catalogue";
import { API_BASE, resolveMediaUrl } from "@/lib/api";
import { Wrench } from "lucide-react";

interface ApiService {
  id: number;
  number: string;
  title: string;
  slug: string | null;
  description: string | null;
  overview_details?: string | null;
  whats_included?: string[] | null;
  image: string | null;
  image_url?: string | null;
}

interface LoadedService {
  item: ServiceItem;
  imageSrc: string | null;
  overviewDetails: string | null;
  whatsIncluded: string[];
}

export default function ServiceDetailClient({ slug }: { slug: string }) {
  const [service, setService] = useState<LoadedService | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch(`${API_BASE}/api/v1/services/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        if (!payload?.data) {
          setService(null);
          return;
        }
        const s = payload.data as ApiService;
        setService({
          item: {
            number: s.number,
            title: s.title,
            description: s.description || "",
            icon: Wrench,
          },
          imageSrc: resolveMediaUrl(s.image || s.image_url) || null,
          overviewDetails: s.overview_details || null,
          whatsIncluded: Array.isArray(s.whats_included) ? s.whats_included : [],
        });
      })
      .catch(() => {
        if (active) setService(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <div className="min-h-[60vh] bg-[#F4F2ED]" />;
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Service not found
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          This service could not be loaded from the database.
        </p>
        <Link
          href="/services"
          className="mt-6 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C95720]"
        >
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.item.title },
        ]}
      />

      <ServiceDetailView
        service={service.item}
        imageSrc={service.imageSrc}
        overviewDetails={service.overviewDetails}
        whatsIncluded={service.whatsIncluded}
      />
    </>
  );
}
