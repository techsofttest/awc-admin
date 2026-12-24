import {
  Product,
  ProductAttributePair,
  ProductCategory,
  ProductServiceDocs,
  toCategorySlug,
} from "@/types/catalogue";

export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

export function resolveMediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/uploads/")) return `${API_BASE}${path}`;
  return encodeURI(path);
}

export function formatUsdPrice(price: string | null | undefined): string {
  if (!price || !price.trim()) return "";
  const numeric = Number.parseFloat(price.replace(/[^0-9.]/g, ""));
  if (!Number.isNaN(numeric)) {
    return `$${numeric.toLocaleString("en-US")}`;
  }
  return price.trim().startsWith("$") ? price.trim() : `$${price.trim()}`;
}

export function getImageWithFallback(
  primary: string | null | undefined,
  fallback: string | null | undefined
): { src: string | undefined; fallbackSrc: string | undefined } {
  const primaryUrl = resolveMediaUrl(primary);
  const fallbackUrl = resolveMediaUrl(fallback);
  return {
    src: primaryUrl || fallbackUrl,
    fallbackSrc: primaryUrl && fallbackUrl && primaryUrl !== fallbackUrl ? fallbackUrl : undefined,
  };
}

export function applyImageFallback(
  e: React.SyntheticEvent<HTMLImageElement>,
  fallbackSrc?: string
) {
  if (!fallbackSrc) return;
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied === "1") return;
  img.dataset.fallbackApplied = "1";
  img.src = fallbackSrc;
}

export interface ApiProduct {
  id: number;
  name: string;
  full_name?: string | null;
  slug?: string | null;
  code: string;
  price?: string | null;
  image: string | null;
  image_url?: string | null;
  description: string | null;
  overview?: string | null;
  key_attributes?: ProductAttributePair[] | null;
  attributes?: ProductAttributePair[] | null;
  service_docs?: ProductServiceDocs | null;
  capacity: string | null;
  lift: string | null;
  application: string | null;
  availability: "In stock" | "Out of stock" | "Made to order";
  featured?: boolean;
  category?: {
    id: number;
    name: string;
    slug?: string | null;
    matching_category?: string | null;
  } | null;
  brand?: {
    id: number;
    name: string;
    slug?: string | null;
  } | null;
}

export function mapApiProduct(p: ApiProduct): Product {
  const categoryName = p.category?.name || "All products";
  const categorySlug = p.category?.slug || toCategorySlug(categoryName);

  return {
    id: p.id,
    name: p.name,
    fullName: p.full_name || p.name,
    slug: p.slug || undefined,
    category: (p.category?.matching_category || categoryName) as ProductCategory,
    categoryName,
    categorySlug,
    brandName: p.brand?.name || "",
    code: p.code,
    price: p.price || "",
    image: p.image || "",
    imageUrl: p.image_url || "",
    description: p.description || "",
    overview: p.overview || "",
    keyAttributes: Array.isArray(p.key_attributes) ? p.key_attributes : undefined,
    attributes: Array.isArray(p.attributes) ? p.attributes : undefined,
    serviceDocs: p.service_docs || null,
    capacity: p.capacity || "",
    lift: p.lift || "",
    application: p.application || "",
    availability: p.availability || "In stock",
    featured: Boolean(p.featured),
  };
}
