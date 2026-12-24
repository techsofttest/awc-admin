"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import CategorySection from "@/components/home/CategorySection";
import ProductCatalogueSection from "@/components/home/ProductCatalogueSection";
import { Product } from "@/types/catalogue";
import { useSearchContext } from "@/context/SearchContext";
import BrandsSection from "@/components/home/BrandsSection";
import { API_BASE, ApiProduct, mapApiProduct } from "@/lib/api";

export default function ProductsListingView() {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } =
    useSearchContext();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [compareProducts, setCompareProducts] = useState<number[]>([]);
  const [showAllBrands, setShowAllBrands] = useState(
    searchParams.get("brands") === "all"
  );

  useEffect(() => {
    if (searchParams.get("brands") === "all") {
      setShowAllBrands(true);
    }
    const urlSearch = searchParams.get("search");
    if (urlSearch !== null) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams, setSearchQuery]);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/products`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data || !Array.isArray(payload.data)) return;
        setProducts((payload.data as ApiProduct[]).map(mapApiProduct));
      })
      .catch(() => {
        // Leave blank if nothing is fetched from DB
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory && activeCategory !== "All products") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (selectedBrand && selectedBrand !== "All") {
      result = result.filter((p) => p.brandName === selectedBrand);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.application.toLowerCase().includes(q)
      );
    }

    return result;
  }, [products, activeCategory, selectedBrand, searchQuery]);

  const toggleCompare = (id: number) => {
    setCompareProducts((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 3
          ? [...current, id]
          : current
    );
  };

  return (
    <>
      <CategorySection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        compact
      />

      <BrandsSection
        selectedBrand={selectedBrand}
        onSelectBrand={(brandName) =>
          setSelectedBrand((prev) => (prev === brandName ? null : brandName))
        }
        showAllBrands={showAllBrands}
        onViewAll={() => setShowAllBrands(true)}
      />

      <ProductCatalogueSection
        title="Most selling products."
        hasData={products.length > 0}
        filteredProducts={filteredProducts}
        compareProducts={compareProducts}
        onToggleCompare={toggleCompare}
        onClearCompare={() => setCompareProducts([])}
        onClearSearch={() => {
          setSearchQuery("");
          setActiveCategory("All products");
          setSelectedBrand(null);
        }}
      />
    </>
  );
}
