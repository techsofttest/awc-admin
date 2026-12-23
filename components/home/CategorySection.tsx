"use client";

import { useEffect, useState } from "react";
import { ProductCategory } from "@/types/catalogue";
import Reveal from "@/components/ui/Reveal";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  matching_category: string | null;
  icon: string | null;
  image: string | null;
}

type CategorySectionProps = {
  activeCategory?: ProductCategory;
  onSelectCategory?: (category: ProductCategory) => void;
  compact?: boolean;
};

export default function CategorySection({
  activeCategory,
  onSelectCategory,
  compact = false,
}: CategorySectionProps) {
  const [categories, setCategories] = useState<ApiCategory[]>([]);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data || !Array.isArray(payload.data)) return;
        setCategories(payload.data);
      })
      .catch(() => {
        // Leave blank if nothing is fetched from DB
      });

    return () => {
      active = false;
    };
  }, []);

  const handleClick = (cat: ProductCategory) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    const target = document.getElementById("products");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
            <section id="categories" className={`scroll-mt-10 bg-[#F4F2ED] ${compact ? "py-6 lg:py-8" : "py-12 lg:py-16"}`}>
              <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
                <Reveal>
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
                    <div className="max-w-3xl">
                      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
                        Explore equipment by family.
                      </h2>
                    </div>
                {categories.length > 0 && (
                  <span className="text-xs text-[#747773]">
                    {categories.length} equipment categories
                  </span>
                )}
              </div>
            </Reveal>

            {categories.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {
                    categories.map((item, index) => {
                      const matchingCategory = (item.matching_category || "All products") as ProductCategory;
                      const isSelected =
                        activeCategory &&
                      activeCategory === matchingCategory &&
                        matchingCategory !== "All products";
                      const imageUrl = resolveMediaUrl(item.image || item.icon);

                      return (
                          <Reveal key={item.id} delayMs={(index % 6) * 50} className="h-full">
                            <button
                              type="button"
                              onClick={() => handleClick(matchingCategory)}
                              className={`group flex h-full w-full flex-col items-center justify-between p-4 text-center transition-all duration-300 ${isSelected
                                  ? "bg-white text-white shadow-md ring-2 ring-[#E46A2A]"
                                  : "bg-white text-[#25282A] hover:-translate-y-1 hover:bg-white hover:shadow-md"
                                }`}
                            >
                              <div className="flex h-28 w-full items-center justify-center overflow-hidden bg-white p-2 transition-colors group-hover:bg-white/60">
                                {imageUrl && (
                                  <img
                                    src={imageUrl}
                                    alt={item.name}
                                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                    loading="lazy"
                                  />
                                )}
                              </div>

                              <span
                                className={`mt-3.5 line-clamp-2 text-xs font-medium uppercase tracking-tight sm:text-sm ${isSelected
                                    ? "text-white"
                                    : "text-[#25282A] group-hover:text-[#E46A2A]"
                                  }`}
                              >
                                {item.name}
                              </span>
                            </button>
                          </Reveal>
                          );
            })}
                        </div>
        )}
      </div>
    </section>
  );
}
