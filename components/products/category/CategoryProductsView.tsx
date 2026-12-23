"use client";

import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CategoryProductGrid from "@/components/products/category/CategoryProductGrid";
import ProductFilterSidebar, {
  FilterOption,
  SelectedFilters,
} from "@/components/products/category/ProductFilterSidebar";
import { Product } from "@/types/catalogue";
import { useSearchContext } from "@/context/SearchContext";
import { API_BASE, ApiProduct, mapApiProduct } from "@/lib/api";

interface ApiCategory {
  id: number;
  name: string;
  slug: string;
}

function buildOptions(
  items: Product[],
  getter: (p: Product) => string
): FilterOption[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const val = getter(item).trim();
    if (!val) continue;
    counts.set(val, (counts.get(val) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const emptyFilters: SelectedFilters = {
  availability: [],
  brand: [],
  capacity: [],
  application: [],
  lift: [],
};

type CategoryProductsViewProps = {
  categorySlug: string;
};

export default function CategoryProductsView({
  categorySlug,
}: CategoryProductsViewProps) {
  const { setActiveCategory, setSearchQuery } = useSearchContext();
  const [pageTitle, setPageTitle] = useState(() => formatSlugTitle(categorySlug));
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [compareProducts, setCompareProducts] = useState<number[]>([]);
  const [selectedFilters, setSelectedFilters] =
    useState<SelectedFilters>(emptyFilters);

  useEffect(() => {
    let active = true;
    setSelectedFilters(emptyFilters);
    setLoaded(false);

    fetch(`${API_BASE}/api/v1/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data || !Array.isArray(payload.data)) return;
        const match = (payload.data as ApiCategory[]).find(
          (c) => c.slug === categorySlug
        );
        if (match?.name) {
          setPageTitle(match.name);
        }
      })
      .catch(() => { });

    fetch(`${API_BASE}/api/v1/products?category=${encodeURIComponent(categorySlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        if (!payload?.data || !Array.isArray(payload.data)) {
          setCategoryProducts([]);
          return;
        }
        setCategoryProducts((payload.data as ApiProduct[]).map(mapApiProduct));
      })
      .catch(() => {
        if (active) setCategoryProducts([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [categorySlug]);

  const availabilityOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.availability),
    [categoryProducts]
  );
  const brandOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.brandName || ""),
    [categoryProducts]
  );
  const capacityOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.capacity),
    [categoryProducts]
  );
  const applicationOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.application),
    [categoryProducts]
  );
  const liftOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.lift),
    [categoryProducts]
  );

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter((product) => {
      if (
        selectedFilters.availability.length > 0 &&
        !selectedFilters.availability.includes(product.availability)
      ) {
        return false;
      }
      if (
        selectedFilters.brand.length > 0 &&
        !selectedFilters.brand.includes(product.brandName || "")
      ) {
      return false;
    }
    if (
      selectedFilters.capacity.length > 0 &&
      !selectedFilters.capacity.includes(product.capacity)
    ) {
      return false;
    }
    if (
      selectedFilters.application.length > 0 &&
      !selectedFilters.application.includes(product.application)
    ) {
      return false;
    }
    if (
      selectedFilters.lift.length > 0 &&
      !selectedFilters.lift.includes(product.lift)
    ) {
      return false;
    }
    return true;
  });
}, [categoryProducts, selectedFilters]);

const handleToggleFilter = (
  group: keyof SelectedFilters,
  value: string
) => {
  setSelectedFilters((prev) => {
    const current = prev[group];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    return { ...prev, [group]: next };
  });
};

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
    <Breadcrumb
      items={[
        { label: "Home", href: "/" },
        { label: "Products", href: "/products" },
        { label: pageTitle },
      ]}
    />

    <div className="mx-auto max-w-[1600px] px-6 pt-4 pb-10 lg:px-10 lg:pt-5 lg:pb-14">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start">
        <ProductFilterSidebar
          availabilityOptions={availabilityOptions}
          brandOptions={brandOptions}
          capacityOptions={capacityOptions}
          applicationOptions={applicationOptions}
          liftOptions={liftOptions}
          selected={selectedFilters}
          onToggleFilter={handleToggleFilter}
          onClearAll={() => setSelectedFilters(emptyFilters)}
        />

        <CategoryProductGrid
          title={pageTitle}
          hasData={!loaded || categoryProducts.length > 0}
          filteredProducts={filteredProducts}
          compareProducts={compareProducts}
          onToggleCompare={toggleCompare}
          onClearCompare={() => setCompareProducts([])}
          onClearSearch={() => {
            setSelectedFilters(emptyFilters);
            setSearchQuery("");
            setActiveCategory("All products");
          }}
        />
      </div>
    </div>
  </>
);
}
