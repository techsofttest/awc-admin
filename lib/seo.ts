import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export interface SeoPageRecord {
  page_key: string;
  page_name: string;
  route_path?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  canonical_url?: string | null;
  robots?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image?: string | null;
  og_image_url?: string | null;
  og_type?: string | null;
  twitter_card?: string | null;
}

export interface DetailSeoFields {
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  canonical_url?: string | null;
  robots?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image?: string | null;
}

function parseRobots(robotsStr?: string | null): Metadata["robots"] {
  const normalized = (robotsStr || "index, follow").toLowerCase();
  return {
    index: !normalized.includes("noindex"),
    follow: !normalized.includes("nofollow"),
  };
}

function parseKeywords(keywordsStr?: string | null): string[] | undefined {
  if (!keywordsStr) return undefined;
  const list = keywordsStr
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  return list.length > 0 ? list : undefined;
}

function resolveCanonical(canonical?: string | null, fallbackPath?: string): string {
  const raw = (canonical || fallbackPath || "/").trim();
  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw;
  }
  const normalizedPath = raw.startsWith("/") ? raw : `/${raw}`;
  return `${SITE_URL}${normalizedPath}`;
}

function resolveOgImages(imagePath?: string | null, alt?: string): { url: string; alt?: string }[] | undefined {
  const resolved = resolveMediaUrl(imagePath);
  if (!resolved) return undefined;
  const absolute = resolved.startsWith("http")
    ? resolved
    : `${SITE_URL}${resolved.startsWith("/") ? "" : "/"}${resolved}`;
  return [{ url: absolute, alt }];
}

function stripHtml(text?: string | null): string {
  if (!text) return "";
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function fetchPageMetadata(
  pageKey: string,
  fallback: {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    robots?: string;
  }
): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  let record: SeoPageRecord | null = null;

  try {
    const res = await fetch(`${API_BASE}/api/v1/seo/${encodeURIComponent(pageKey)}`);
    if (res.ok) {
      const payload = await res.json();
      if (payload?.data) {
        record = payload.data as SeoPageRecord;
      }
    }
  } catch {
    // Fall back gracefully when backend is unreachable at build time
  }

  const title = record?.meta_title?.trim() || fallback.title;
  const description = record?.meta_description?.trim() || fallback.description;
  const ogTitle = record?.og_title?.trim() || title;
  const ogDescription = record?.og_description?.trim() || description;
  const canonical = resolveCanonical(record?.canonical_url, record?.route_path || fallback.path);
  const keywords = parseKeywords(record?.meta_keywords) ?? fallback.keywords;
  const robots = parseRobots(record?.robots || fallback.robots);
  const ogImages = resolveOgImages(record?.og_image || record?.og_image_url, ogTitle);
  const ogType = record?.og_type === "article" ? "article" : "website";
  const twitterCard = record?.twitter_card === "summary" ? "summary" : "summary_large_image";

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      type: ogType,
      siteName: "AWC",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: twitterCard,
      title: ogTitle,
      description: ogDescription,
      ...(ogImages ? { images: ogImages.map((i) => i.url) } : {}),
    },
  };
}

export function buildDetailMetadata(options: {
  seo?: DetailSeoFields | null;
  fallbackTitle: string;
  fallbackDescription: string;
  fallbackImage?: string | null;
  path: string;
  ogType?: "website" | "article";
}): Metadata {
  const { seo, fallbackTitle, fallbackDescription, fallbackImage, path, ogType = "website" } = options;

  const title = seo?.meta_title?.trim() || fallbackTitle;
  const description =
    seo?.meta_description?.trim() ||
    stripHtml(fallbackDescription).slice(0, 160) ||
    "AWC engineered lifting systems and industrial equipment.";
  const ogTitle = seo?.og_title?.trim() || title;
  const ogDescription = seo?.og_description?.trim() || description;
  const canonical = resolveCanonical(seo?.canonical_url, path);
  const keywords = parseKeywords(seo?.meta_keywords);
  const robots = parseRobots(seo?.robots);
  const ogImages = resolveOgImages(seo?.og_image || fallbackImage, ogTitle);

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      type: ogType,
      siteName: "AWC",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      ...(ogImages ? { images: ogImages.map((i) => i.url) } : {}),
    },
  };
}

export async function fetchProductMetadata(slug: string): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE}/api/v1/products/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const payload = await res.json();
      const p = payload?.data;
      if (p) {
        return buildDetailMetadata({
          seo: p,
          fallbackTitle: `${p.full_name || p.name} | AWC Products`,
          fallbackDescription: p.overview || p.description || `${p.name} (${p.code || ""}) engineered lifting equipment from AWC.`,
          fallbackImage: p.image || p.image_url,
          path: `/product/${slug}`,
        });
      }
    }
  } catch { }

  return buildDetailMetadata({
    fallbackTitle: "Product Details | AWC",
    fallbackDescription: "Explore engineered lifting systems, cranes, hoists, and components from AWC.",
    path: `/product/${slug}`,
  });
}

export async function fetchCategoryMetadata(slug: string): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE}/api/v1/categories/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const payload = await res.json();
      const c = payload?.data;
      if (c) {
        return buildDetailMetadata({
          seo: c,
          fallbackTitle: `${c.name} | AWC Lifting Equipment`,
          fallbackDescription: `Browse certified ${c.name} equipment, specifications, and models from AWC.`,
          fallbackImage: c.image || c.icon,
          path: `/products/${slug}`,
        });
      }
    }
  } catch { }

  return buildDetailMetadata({
    fallbackTitle: "Product Category | AWC",
    fallbackDescription: "Browse industrial lifting equipment categories from AWC.",
    path: `/products/${slug}`,
  });
}

export async function fetchServiceMetadata(slug: string): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE}/api/v1/services/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const payload = await res.json();
      const s = payload?.data;
      if (s) {
        return buildDetailMetadata({
          seo: s,
          fallbackTitle: `${s.title} | AWC Lifecycle Services`,
          fallbackDescription: s.description || s.overview_details || `Certified ${s.title} services from AWC field engineering teams.`,
          fallbackImage: s.image || s.image_url,
          path: `/services/${slug}`,
        });
      }
    }
  } catch { }

  return buildDetailMetadata({
    fallbackTitle: "Service Details | AWC",
    fallbackDescription: "Certified crane inspection, maintenance, and modernization services from AWC.",
    path: `/services/${slug}`,
  });
}

export async function fetchNewsMetadata(slug: string): Promise<Metadata> {
  "use cache";
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE}/api/v1/news/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const payload = await res.json();
      const n = payload?.data;
      if (n) {
        return buildDetailMetadata({
          seo: n,
          fallbackTitle: `${n.title} | AWC News & Updates`,
          fallbackDescription: n.summary || n.content || `Read ${n.title} on AWC News & Updates.`,
          fallbackImage: n.image,
          path: `/news/${slug}`,
          ogType: "article",
        });
      }
    }
  } catch { }

  return buildDetailMetadata({
    fallbackTitle: "News & Updates | AWC",
    fallbackDescription: "Latest engineering insights, product news, and updates from AWC.",
    path: `/news/${slug}`,
    ogType: "article",
  });
}

