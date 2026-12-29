"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, FileText, Play, Search } from "lucide-react";
import { API_BASE, ApiProduct, resolveMediaUrl } from "@/lib/api";

interface ApiVideo {
  id: number;
  title: string;
  published_date: string | null;
  duration: string;
  youtube_id: string;
  thumbnail: string | null;
}

interface ResourceCardItem {
  id: string;
  kind: "document" | "video";
  category: "Datasheets & CAD" | "Instructional Videos";
  title: string;
  description: string;
  meta: string;
  href: string;
}

const filterTabs = ["All", "Datasheets & CAD", "Instructional Videos"] as const;
type ResourceFilter = (typeof filterTabs)[number];

export default function ResourcesHubView() {
  const [activeCategory, setActiveCategory] = useState<ResourceFilter>("All");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<ResourceCardItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetch(`${API_BASE}/api/v1/products`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE}/api/v1/videos`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([productsPayload, videosPayload]) => {
        if (!active) return;
        const collected: ResourceCardItem[] = [];

        if (Array.isArray(productsPayload?.data)) {
          for (const p of productsPayload.data as ApiProduct[]) {
            const docs = p.service_docs?.documents ?? [];
            docs.forEach((doc, idx) => {
              const url = resolveMediaUrl(doc.file_path);
              if (!url) return;
              collected.push({
                id: `doc-${p.id}-${idx}`,
                kind: "document",
                category: "Datasheets & CAD",
                title: doc.title || `${p.name} Datasheet`,
                description: `${p.full_name || p.name} (${p.code})`,
                meta: p.category?.name || p.code,
                href: url,
              });
            });
          }
        }

        if (Array.isArray(videosPayload?.data)) {
          for (const v of videosPayload.data as ApiVideo[]) {
            collected.push({
              id: `vid-${v.id}`,
              kind: "video",
              category: "Instructional Videos",
              title: v.title,
              description: v.published_date ? `Published ${v.published_date}` : "Technical video walkthrough",
              meta: `Video • ${v.duration}`,
              href: `https://www.youtube.com/watch?v=${v.youtube_id}`,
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
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
            Technical Library
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
            Datasheets, manuals &amp; CAD resources.
          </h1>
        </div>

        <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
          Access engineering specifications, instructional videos, and
          dimensional drawings for AWC lifting systems.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="mb-8 flex flex-col gap-4 rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
            {
              filterTabs.map((cat) => {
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
              })
            }
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747773]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search resources..."
            className="w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/50 py-2 pl-9 pr-3 text-sm text-[#25282A] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

                {loaded && filtered.length === 0 ? (
                  <div className="rounded-sm bg-white p-12 text-center text-sm text-[#747773] shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
                    No resources found.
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
                            <span className="text-[#747773]">{item.meta}</span>
                          </div>

                          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
                            {item.title}
                          </h2>
                          <p className="mt-2 text-sm leading-6 text-[#747773]">
                            {item.description}
                          </p>
                        </div>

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
                            ) : (
                              <>
                                <FileText className="h-3.5 w-3.5 text-[#E46A2A]" />
                                <span>Download Document</span>
                                <Download className="h-3.5 w-3.5" />
                              </>
                            )}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                  <div className="mt-10 rounded-sm bg-[#25282A] p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
                    <div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold">
                        Need custom CAD drawings or compliance certificates?
                      </h3>
                      <p className="mt-1 text-xs text-white/75">
                        Contact our engineering desk for project-specific documentation.
                      </p>
                    </div>
        <Link
                      href="/contact"
                      className="mt-4 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C95720] sm:mt-0"
                    >
                    Contact Engineering
                  </Link>
              </div>
            </section>
            );
}
