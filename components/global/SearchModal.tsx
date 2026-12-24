"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Search, X } from "lucide-react";
import { CategoryItem, Product, ProductCategory, toProductSlug } from "@/types/catalogue";
import { API_BASE, ApiProduct, applyImageFallback, formatUsdPrice, getImageWithFallback, mapApiProduct } from "@/lib/api";

type SearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: CategoryItem[];
  onSelectCategory: (category: ProductCategory) => void;
};

const defaultRecommendations = [
  "Electric chain hoist",
  "Overhead bridge crane",
  "Manual chain hoist",
  "Wire rope hoist",
  "Gantry crane",
  "VFD",
  "Spreader",
];

export default function SearchModal({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
}: SearchModalProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Live DB search when typing
  useEffect(() => {
    if (!isOpen) return;
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    let active = true;
    setSearching(true);

    const timer = setTimeout(() => {
      fetch(`${API_BASE}/api/v1/products?search=${encodeURIComponent(trimmed)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          if (!active) return;
          if (Array.isArray(payload?.data)) {
            setResults((payload.data as ApiProduct[]).slice(0, 6).map(mapApiProduct));
          } else {
            setResults([]);
          }
        })
        .catch(() => {
          if (active) setResults([]);
        })
        .finally(() => {
          if (active) setSearching(false);
        });
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery, isOpen]);

  const handleExecuteSearch = (query: string) => {
    const trimmed = query.trim();
    onSearchChange(trimmed);
    onClose();
    router.push(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : "/products");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleExecuteSearch(searchQuery);
    }
  };

  if (!isOpen) return null;

  const hasQuery = searchQuery.trim().length >= 2;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/45 backdrop-blur-[2px] px-4 pt-16 sm:pt-20">
      <div
        ref={containerRef}
        className="relative w-full max-w-xl overflow-hidden rounded-lg border border-[#E5E1D8] bg-white shadow-2xl"
      >
        {/* Top Search Input Box */}
        <div className="border-b border-[#E5E1D8] bg-white p-4 sm:p-5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by product name, SKU code, or application..."
                className="w-full bg-transparent text-base font-normal text-[#25282A] outline-none placeholder:text-[#747773] sm:text-lg"
              />
              <button
                type="button"
                onClick={onClose}
                className="ml-2 p-1 text-[#747773] transition-colors hover:text-[#25282A]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-end pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[#E46A2A] px-6 py-2 text-sm font-medium text-white transition-all hover:bg-[#C95720] active:scale-95"
              >
                <Search className="h-4 w-4 stroke-[2.5]" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>

        {/* Live Search Results or Recommendations */}
        <div className="max-h-[60vh] overflow-y-auto bg-white px-5 py-5 sm:px-6">
          {hasQuery ? (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E1D8]/60 pb-3">
                <span className="text-sm font-semibold tracking-tight text-[#25282A]">
                  Matching Products
                </span>
                {searching && (
                  <Loader2 className="h-4 w-4 animate-spin text-[#E46A2A]" />
                )}
              </div>

              {!searching && results.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#747773]">
                  No products found matching &ldquo;{searchQuery.trim()}&rdquo;.
                </p>
              ) : (
                <div className="mt-2 divide-y divide-[#E5E1D8]/40">
                  {results.map((product) => {
                    const href = `/product/${product.slug || toProductSlug(product)}`;
                    const { src: img, fallbackSrc } = getImageWithFallback(product.image, product.imageUrl);
                    const price = formatUsdPrice(product.price);

                    return (
                      <Link
                        key={product.id}
                        href={href}
                        onClick={onClose}
                        className="group flex items-center justify-between gap-3 py-3 transition-colors hover:bg-[#F4F2ED]/60"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {img && (
                            <img
                              src={img}
                              alt={product.name}
                              onError={(e) => applyImageFallback(e, fallbackSrc)}
                              className="h-11 w-14 shrink-0 rounded-xs bg-[#EAE8E2] object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#25282A] group-hover:text-[#E46A2A]">
                              {product.fullName || product.name}
                            </p>
                            <p className="text-xs text-[#747773]">
                              {product.code}
                              {product.categoryName ? ` • ${product.categoryName}` : ""}
                            </p>
                          </div>
                        </div>
                        {price && (
                          <span className="shrink-0 text-sm font-bold text-[#E46A2A]">
                            {price}
                          </span>
                        )}
                      </Link>
                    );
                  })}

                  {results.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleExecuteSearch(searchQuery)}
                      className="flex w-full items-center justify-center gap-1.5 pt-3 text-xs font-semibold uppercase tracking-wider text-[#E46A2A] hover:underline"
                    >
                      <span>View all results on Products page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E1D8]/40 pb-3">
                <span className="text-sm font-semibold tracking-tight text-[#25282A]">
                  Recommended searches
                </span>
              </div>

              <div className="mt-2 divide-y divide-[#E5E1D8]/10">
                {defaultRecommendations.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleExecuteSearch(item)}
                    className="group flex w-full items-center justify-between py-2.5 text-left text-sm text-[#25282A] transition-colors hover:text-[#E46A2A]"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      {item}
                    </span>
                    <span className="text-xs text-[#747773] opacity-0 transition-opacity group-hover:opacity-100">
                      Search ↵
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
