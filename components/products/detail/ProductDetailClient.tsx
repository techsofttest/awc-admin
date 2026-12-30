"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductDetailView from "@/components/products/detail/ProductDetailView";
import RelatedProductsCarousel from "@/components/products/detail/RelatedProductsCarousel";
import ProductQuoteForm from "@/components/quote/ProductQuoteForm";
import { Product } from "@/types/catalogue";
import { API_BASE, ApiProduct, mapApiProduct } from "@/lib/api";

type ProductDetailClientProps = {
  slug: string;
};

export default function ProductDetailClient({ slug }: ProductDetailClientProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setProduct(null);
    setRelatedProducts([]);

    fetch(`${API_BASE}/api/v1/products/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        if (!payload?.data) {
          setProduct(null);
          return;
        }
        setProduct(mapApiProduct(payload.data as ApiProduct));
        const related = Array.isArray(payload.related)
          ? (payload.related as ApiProduct[]).map(mapApiProduct)
          : [];
        setRelatedProducts(related);
      })
      .catch(() => {
        if (active) setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <div className="min-h-[60vh] bg-white" />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          This product could not be loaded from the catalogue.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C95720]"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const categoryLabel = product.categoryName || product.category;
  const categorySlug = product.categorySlug || "all-products";

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: categoryLabel, href: `/products/${categorySlug}` },
          { label: product.name },
        ]}
      />

      <ProductDetailView product={product} />

      <RelatedProductsCarousel products={relatedProducts} />

      <ProductQuoteForm
        productName={product.fullName || product.name}
        productCode={product.code}
      />
    </>
  );
}

