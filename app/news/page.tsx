"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionLabel from "@/components/ui/SectionLabel";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface ApiNewsArticle {
  id: number;
  title: string;
  slug: string;
  category: string;
  published_date: string | null;
  read_time: string | null;
  image: string | null;
  summary: string | null;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<ApiNewsArticle[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/news`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        if (Array.isArray(payload?.data)) {
          setArticles(payload.data as ApiNewsArticle[]);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category).filter(Boolean)));
    return ["All", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (selectedCategory !== "All" && a.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          (a.summary || "").toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [articles, selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "News & Updates" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionLabel className="mb-3">News &amp; Updates</SectionLabel>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
              Latest news and updates.
            </h1>
            <p className="mt-3 text-sm text-[#747773] sm:text-base">
              Engineering breakthroughs, industry case studies, safety standards, and crane modernization insights.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747773]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-sm border border-[#E5E1D8] bg-white py-2.5 pl-9 pr-3 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
            />
          </div>
        </div>

        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#E46A2A] text-white"
                    : "border border-[#E5E1D8] bg-white text-[#25282A] hover:border-[#E46A2A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loaded && filtered.length === 0 ? (
          <div className="rounded-md border border-[#E5E1D8] bg-white p-12 text-center text-sm text-[#747773]">
            No news articles found.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => {
              const imageUrl = resolveMediaUrl(article.image);
              const href = `/news/${article.slug}`;

              return (
                <article
                  key={article.id}
                  className="group flex h-full flex-col overflow-hidden rounded-md border border-[#E5E1D8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#25282A]/20 hover:shadow-lg"
                >
                  <Link href={href} className="relative aspect-[16/10] w-full overflow-hidden bg-[#25282A]">
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    <div className="absolute left-4 top-4">
                      <span className="rounded bg-[#25282A]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                        {article.category}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {(article.published_date || article.read_time) && (
                      <div className="mb-3 flex items-center gap-4 text-xs text-[#747773]">
                        {article.published_date && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#E46A2A]" />
                            <span>{article.published_date}</span>
                          </span>
                        )}
                        {article.published_date && article.read_time && <span>•</span>}
                        {article.read_time && (
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#747773]" />
                            <span>{article.read_time}</span>
                          </span>
                        )}
                      </div>
                    )}

                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-medium tracking-tight text-[#25282A] transition-colors group-hover:text-[#E46A2A] sm:text-2xl">
                      <Link href={href}>{article.title}</Link>
                    </h2>

                    {article.summary && (
                      <p className="mt-3 text-sm leading-6 text-[#747773]">
                        {article.summary}
                      </p>
                    )}

                    <div className="mt-auto pt-6">
                      <Link
                        href={href}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]"
                      >
                        <span>Read full story</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

