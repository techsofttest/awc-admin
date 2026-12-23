"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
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
  link: string | null;
}

export default function NewsAndUpdatesSection() {
  const [articles, setArticles] = useState<ApiNewsArticle[]>([]);

    useEffect(() => {
      let active = true;

      fetch(`${API_BASE}/api/v1/news`)
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          if (!active || !payload?.data || !Array.isArray(payload.data)) return;
          setArticles(payload.data);
        })
        .catch(() => {
          // Leave blank if nothing is fetched from DB
        });

      return () => {
        active = false;
      };
    }, []);

    return (
      <section id="news" className="scroll-mt-10 bg-[#F4F2ED] py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <Reveal>
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <SectionLabel className="mb-3">News &amp; Updates</SectionLabel>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
                  Latest news and updates.
                </h2>
                <p className="mt-3 text-sm text-[#747773] sm:text-base">
                  Explore our latest engineering breakthroughs, industry case studies, and crane modernization insights.
                </p>
              </div>

              <Button
                href="#contact"
                variant="tertiary"
                color="dark"
                size="md"
                icon={<ArrowRight className="h-4 w-4 text-[#E46A2A]" />}
                iconPosition="right"
              >
                View all articles
              </Button>
            </div>
          </Reveal>

                  {articles.length > 0 && (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {articles.map((article, index) => {
                        const imageUrl = resolveMediaUrl(article.image);
                        const href = article.link || "#";

                          return (
                          <Reveal key={article.id} delayMs={index * 80} className="h-full">
                            <article className="group flex h-full flex-col overflow-hidden rounded-md border border-[#E5E1D8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#25282A]/20 hover:shadow-lg">
                              {/* Article Image Container */}
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#25282A]">
                                {imageUrl && (
                                  <img
                                    src={imageUrl}
                                    alt={article.title}
                                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    loading="lazy"
                                  />
                                )}
                                {/* Category Pill Tag */}
                                <div className="absolute left-4 top-4">
                                  <span className="rounded bg-[#25282A]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                                    {article.category}
                                  </span>
                                </div>
                              </div>

                              {/* Article Content */}
                              <div className="flex flex-1 flex-col p-6 sm:p-7">
                                {/* Metadata: Date and Read Time */}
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

                                {/* Title */}
                                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-medium tracking-tight text-[#25282A] transition-colors group-hover:text-[#E46A2A] sm:text-2xl">
                                  <a href={href} className="focus:outline-none">
                                    {article.title}
                                  </a>
                                </h3>

                        {/* Excerpt */ }
                        {
                          article.summary && (
                            <p className="mt-3 text-sm leading-6 text-[#747773]">
                              {article.summary}
                            </p>
                          )
                        }

                        {/* Read More Link */ }
                        <div className="mt-auto pt-6">
                          <a
                            href={href}
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]"
                          >
                            <span>Read full story</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </a>
                        </div>
                    </div>
                  </article>
              </Reveal>
            );
            })}
          </div>
        )}
        </div>
      </section>
    );
  }
