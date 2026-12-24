"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface ApiNewsDetail {
  id: number;
  title: string;
  slug: string;
  category: string;
  published_date: string | null;
  read_time: string | null;
  image: string | null;
  summary: string | null;
  content: string | null;
}

export default function NewsDetailClient({ slug }: { slug: string }) {
  const [article, setArticle] = useState<ApiNewsDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch(`${API_BASE}/api/v1/news/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        setArticle(payload?.data ? (payload.data as ApiNewsDetail) : null);
      })
      .catch(() => {
        if (active) setArticle(null);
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

  if (!article) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Article not found
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          The requested news article could not be found.
        </p>
        <Link
          href="/news"
          className="mt-6 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C95720]"
        >
          Back to News &amp; Updates
        </Link>
      </div>
    );
  }

  const imageUrl = resolveMediaUrl(article.image);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "News & Updates", href: "/news" },
          { label: article.title },
        ]}
      />

      <article className="mx-auto max-w-4xl px-6 py-10 lg:px-10 lg:py-14">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#747773] transition-colors hover:text-[#E46A2A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to News &amp; Updates</span>
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded bg-[#25282A] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            {article.category}
          </span>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          {(article.published_date || article.read_time) && (
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#747773]">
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
        </div>

        {imageUrl && (
          <div className="mt-8 overflow-hidden rounded-md border border-[#E5E1D8] bg-[#25282A]">
            <img
              src={imageUrl}
              alt={article.title}
              className="max-h-[480px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-8 rounded-md border border-[#E5E1D8] bg-white p-6 sm:p-10">
          {article.summary && (
            <p className="text-base font-medium leading-7 text-[#25282A] sm:text-lg">
              {article.summary}
            </p>
          )}

          {article.content && (
            <div className="mt-6 border-t border-[#E5E1D8] pt-6 text-sm leading-7 text-[#25282A] whitespace-pre-line sm:text-base">
              {article.content}
            </div>
          )}
        </div>
      </article>
    </>
  );
}

