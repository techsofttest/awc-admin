"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryItem } from "@/types/catalogue";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";

export type DbIndustryItem = IndustryItem & {
  id?: number;
  slug?: string;
  image_url?: string | null;
  recommended_equipment?: string | null;
};

type IndustryCardProps = {
  industry: DbIndustryItem;
  index?: number;
};

export default function IndustryCard({ industry }: IndustryCardProps) {
  const { src: imageUrl, fallbackSrc } = getImageWithFallback(industry.image, industry.image_url);

  return (
    <Link
      href="/products"
      className="group flex flex-col justify-between overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE8E2]">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={industry.title}
              onError={(e) => applyImageFallback(e, fallbackSrc)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          )}
        </div>

        <div className="p-6 pb-0">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
            {industry.title}
          </h2>
          {industry.description && (
            <p className="mt-2 text-sm leading-6 text-[#747773]">
              {industry.description}
            </p>
          )}
          {industry.recommended_equipment && (
            <p className="mt-3 text-xs text-[#747773]">
              Key systems:{" "}
              <span className="font-semibold text-[#25282A]">
                {industry.recommended_equipment}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5 p-6 pt-5 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
        <span>Explore Equipment</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
