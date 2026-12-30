"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, FileText, Play, Search } from "lucide-react";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface ApiResource {
  id: number;
  title: string;
  category: string;
  description: string | null;
  meta: string | null;
  kind: "document" | "video" | "link";
  file_path: string | null;
  external_url: string | null;
}

interface ResourcesPageCms {
  label?: string | null;
  title?: string | null;
  description?: string | null;
  cta_text?: string | null;
  cta_link?: string | null;
  extra_data?: {
    cta_heading?: string;
    cta_description?: string;
  } | null;
}

interface ResourceCardItem {
  id: string;
  kind: "document" | "video" | "link";
  category: string;
  title: string;
  description: string;
  meta: string;
  href: string;
}

export default function ResourcesHubView() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<ResourceCardItem[]>([]);
  const [cms, setCms] = useState<ResourcesPageCms | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch(`${API_BASE}/api/v1/cms/resources_page`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE}/api/v1/resources`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([cmsPayload, resourcesPayload]) => {
        if (!active) return;

        if (cmsPayload?.data) {
          setCms(cmsPayload.data as ResourcesPageCms);
        }

        const collected: ResourceCardItem[] = [];

        if (Array.isArray(resourcesPayload?.data)) {
          for (const r of resourcesPayload.data as ApiResource[]) {
            const href =
              resolveMediaUrl(r.file_path) || r.external_url || "";
            collected.push({
              id: `res-${r.id}`,
              kind: r.kind || "document",
              category: r.category || "",
              title: r.title,
              description: r.description || "",
              meta: r.meta || "",
              href,
            });
          }
        }

        setItems(collected);
      })
          .finally(() => {
            if (active) setLoaded(true);
          });

        return () => {
          active = false;
        };
      }, []);

    const filterTabs = useMemo(() => {
      const categories = Array.from(
        new Set(items.map((item) => item.category).filter(Boolean))
      );
      return ["All", ...categories];
    }, [items]);

    const filtered = useMemo(() => {
      return items.filter((item) => {
        const matchesCat =
          activeCategory === "All" || item.category === activeCategory;
        const matchesQuery =
          query.trim() === "" ||
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase());
        return matchesCat && matchesQuery;
      });
    }, [items, activeCategory, query]);

    return (
      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        {/* Header */}
        {cms && (cms.label || cms.title || cms.description) && (
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              {cms.label && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
                  {cms.label}
                </p>
              )}
              {cms.title && (
                <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
                  {cms.title}
                </h1>
              )}
            </div>

            {cms.description && (
              <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
                {cms.description}
              </p>
            )}
          </div>
        )}

        {/* Filter Tabs & Search */}
        {items.length > 0 && (
          <div className="mb-8 flex flex-col gap-4 rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${isActive
                      ? "bg-[#E46A2A] text-white"
                      : "bg-[#F4F2ED] text-[#25282A] hover:bg-[#E5E1D8]"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747773]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search safety standards & docs..."
                className="w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/50 py-2 pl-9 pr-3 text-sm text-[#25282A] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {
          items.length > 0 && (
            filtered.length === 0 ? (
              <div className="rounded-sm bg-white p-12 text-center text-sm text-[#747773] shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
                No matching items found.
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold uppercase tracking-wider text-[#E46A2A]">
                          {item.category}
                        </span>
                        {item.meta && (
                          <span className="text-[#747773]">{item.meta}</span>
                        )}
                      </div>

                      <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="mt-2 text-sm leading-6 text-[#747773]">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {item.href && (
                      <div className="mt-6 border-t border-[#E5E1D8] pt-4">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors hover:text-[#E46A2A]"
                        >
                          {item.kind === "video" ? (
                            <>
                              <Play className="h-3.5 w-3.5 text-[#E46A2A]" />
                              <span>Watch Video</span>
                            </>
                          ) : item.kind === "link" ? (
                            <>
                              <ExternalLink className="h-3.5 w-3.5 text-[#E46A2A]" />
                              <span>Open Resource</span>
                            </>
                          ) : (
                            <>
                              <FileText className="h-3.5 w-3.5 text-[#E46A2A]" />
                              <span>Download Document</span>
                              <Download className="h-3.5 w-3.5" />
                            </>
                          )}
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          )
        }

        {cms && (cms.extra_data?.cta_heading || cms.cta_text) && (
          <div className="mt-10 rounded-sm bg-[#25282A] p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              {cms.extra_data?.cta_heading && (
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold">
                  {cms.extra_data.cta_heading}
                </h3>
              )}
              {cms.extra_data?.cta_description && (
                <p className="mt-1 text-xs text-white/75">
                  {cms.extra_data.cta_description}
                </p>
              )}
            </div>
            {cms.cta_text && (
              <Link
                href={cms.cta_link || "/contact"}
                className="mt-4 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C95720] sm:mt-0"
              >
                {cms.cta_text}
              </Link>
            )}
          </div>
        )}
      </section>
    );
  }
