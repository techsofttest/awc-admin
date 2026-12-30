import type { MetadataRoute } from "next";
import { API_BASE } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/about",
    "/products",
    "/services",
    "/services/quote",
    "/industries",
    "/news",
    "/safety-standards",
    "/contact",
    "/terms-and-conditions",
    "/privacy-policy",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  try {
    const [productsRes, categoriesRes, servicesRes, newsRes] = await Promise.all([
      fetch(`${API_BASE}/api/v1/products`, { next: { revalidate: 300 } }).catch(() => null),
      fetch(`${API_BASE}/api/v1/categories`, { next: { revalidate: 300 } }).catch(() => null),
      fetch(`${API_BASE}/api/v1/services`, { next: { revalidate: 300 } }).catch(() => null),
      fetch(`${API_BASE}/api/v1/news`, { next: { revalidate: 300 } }).catch(() => null),
    ]);

    if (categoriesRes?.ok) {
      const json = await categoriesRes.json();
      for (const c of json?.data || []) {
        if (c.slug) {
          entries.push({ url: `${SITE_URL}/products/${c.slug}`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 });
        }
      }
    }

    if (productsRes?.ok) {
      const json = await productsRes.json();
      for (const p of json?.data || []) {
        const key = p.slug || p.code || p.id;
        if (key) {
          entries.push({ url: `${SITE_URL}/product/${key}`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 });
        }
      }
    }

    if (servicesRes?.ok) {
      const json = await servicesRes.json();
      for (const s of json?.data || []) {
        const key = s.slug || s.id;
        if (key) {
          entries.push({ url: `${SITE_URL}/services/${key}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 });
        }
      }
    }

    if (newsRes?.ok) {
      const json = await newsRes.json();
      for (const n of json?.data || []) {
        const key = n.slug || n.id;
        if (key) {
          entries.push({ url: `${SITE_URL}/news/${key}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 });
        }
      }
    }
  } catch {
    // Return static sitemap entries if backend is unavailable
  }

  return entries;
}

