"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceItem, toServiceSlug } from "@/types/catalogue";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";

export type DbServiceItem = Omit<ServiceItem, "icon"> & {
  id?: number;
  slug?: string | null;
  image?: string | null;
  image_url?: string | null;
  icon?: ServiceItem["icon"];
};

type ServiceCardProps = {
  service: DbServiceItem;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const slug = service.slug || toServiceSlug(service.title);
  const { src: imageUrl, fallbackSrc } = getImageWithFallback(service.image, service.image_url);

  return (
    <Link
      href={`/services/${slug}`}
      className="group flex flex-col justify-between overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE8E2]">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={service.title}
              onError={(e) => applyImageFallback(e, fallbackSrc)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          )}
        </div>

        <div className="p-6 pb-0">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
            {service.title}
          </h2>
          {service.description && (
            <p className="mt-2 text-sm leading-6 text-[#747773]">
              {service.description}
            </p>
          )}
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5 p-6 pt-5 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
        <span>View Service Details</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
