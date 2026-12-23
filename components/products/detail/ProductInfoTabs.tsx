"use client";

import { useState } from "react";
import { Clock, Download, FileText, Layers } from "lucide-react";
import { Product } from "@/types/catalogue";
import { formatUsdPrice, resolveMediaUrl } from "@/lib/api";

type TabKey = "specs" | "overview" | "docs";

type ProductInfoTabsProps = {
  product: Product;
};

export default function ProductInfoTabs({ product }: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("specs");
  const brand = product.brandName || "";
  const fullName = product.fullName || product.name;
  const price = formatUsdPrice(product.price);
  const categoryLabel = product.categoryName || product.category;

  const keyAttributeItems =
    product.keyAttributes && product.keyAttributes.length > 0
      ? product.keyAttributes.filter((a) => a.label.trim() && a.value.trim())
      : [
        { label: "Capacity", value: product.capacity },
        { label: "Lift / Span", value: product.lift },
        { label: "Application", value: product.application },
        { label: "Brand", value: brand },
        { label: "Model Code", value: product.code },
        { label: "Availability", value: product.availability },
      ].filter((a) => Boolean(a.value && a.value.trim()));

  const attributeRows =
    product.attributes && product.attributes.length > 0
      ? product.attributes.filter((a) => a.label.trim() && a.value.trim())
      : [
        { label: "Brand / Manufacturer", value: brand },
        { label: "Model Code", value: product.code },
        { label: "Equipment Category", value: categoryLabel },
        { label: "Rated Capacity", value: product.capacity },
        { label: "Standard Lift / Span", value: product.lift },
        { label: "Primary Application", value: product.application },
        { label: "Availability", value: product.availability },
      ].filter((a) => Boolean(a.value && a.value.trim()));

  const serviceDocs = product.serviceDocs;
  const serviceDocuments = serviceDocs?.documents ?? [];

  return (
    <div className="min-w-0 space-y-4">
      <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
          {brand && (
            <>
              <span>{brand}</span>
              <span className="text-[#E5E1D8]">•</span>
            </>
          )}
          <span className="text-[#747773]">{categoryLabel}</span>
        </div>

        <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold tracking-tight text-[#25282A] sm:text-2xl lg:text-3xl">
          {fullName}
        </h1>

        {price && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#E46A2A]/25 bg-[#E46A2A]/5 px-4 py-3">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                  Price
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#E46A2A] sm:text-3xl">
                  {price}
                </span>
              </div>
              <span className="text-xs text-[#747773]">
                per unit (excl. custom span &amp; rigging)
              </span>
            </div>
        )}

            {/* Configuration Pills */}
            {(product.code || product.capacity) && (
              <div className="mt-4 space-y-3 border-b border-[#E5E1D8] pb-5">
                {product.code && (
                  <div>
                    <p className="text-xs font-medium text-[#747773]">
                      Model Number:{" "}
                      <span className="font-semibold text-[#25282A]">
                        {product.code}
                      </span>
                    </p>
                  </div>
                )}

                {product.capacity && (
                  <div>
                    <p className="text-xs font-medium text-[#747773]">
                      Rated Capacity:{" "}
                      <span className="font-semibold text-[#25282A]">
                        {product.capacity}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Attributes Grid */}
            {keyAttributeItems.length > 0 && (
              <div className="mt-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#25282A]">
                  Key Attributes
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-[#E5E1D8] bg-[#E5E1D8] text-xs sm:grid-cols-3">
                  {keyAttributeItems.map((attr, idx) => (
                    <div key={`${attr.label}-${idx}`} className="bg-[#F4F2ED]/60 p-3">
                      <p className="text-[#747773]">{attr.label}</p>
                      <p className="mt-0.5 font-semibold text-[#25282A]">
                        {attr.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Tabbed Details Section */}
        <div className="rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
          <div className="flex border-b border-[#E5E1D8]">
            <button
              type="button"
              onClick={() => setActiveTab("specs")}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "specs"
                ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                : "text-[#747773] hover:text-[#25282A]"
                }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Attributes</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "overview"
                ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                : "text-[#747773] hover:text-[#25282A]"
                }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Description</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("docs")}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "docs"
                ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                : "text-[#747773] hover:text-[#25282A]"
                }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Service & Docs</span>
            </button>
          </div>

          <div className="p-6">
            {activeTab === "specs" && attributeRows.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#E5E1D8]">
                    {attributeRows.map((row, idx) => (
                      <tr key={`${row.label}-${idx}`}>
                        <th className="w-48 py-2.5 pr-4 font-medium text-[#747773]">
                          {row.label}
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "overview" && (product.description || product.overview) && (
              <div className="space-y-3 text-sm leading-7 text-[#25282A]">
                {product.description && <p>{product.description}</p>}
                {
                  product.overview && (
                    <p className="whitespace-pre-line text-[#747773]">
                      {product.overview}
                    </p>
                  )}
              </div>
            )}

            {activeTab === "docs" &&
              (serviceDocs?.summary ||
                serviceDocuments.length > 0 ||
                serviceDocs?.cta_text) && (
                <div className="space-y-4 text-sm text-[#25282A]">
                  {serviceDocs?.summary && (
                    <p className="text-[#747773]">{serviceDocs.summary}</p>
                  )}

                  {serviceDocuments.length > 0 && (
                    <div className="space-y-2">
                      {serviceDocuments.map((doc, idx) => {
                        const docUrl = resolveMediaUrl(doc.file_path);
                        return (
                          <a
                            key={`${doc.title}-${idx}`}
                            href={docUrl || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/50 px-4 py-2.5 text-xs font-medium text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
                          >
                            <span className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-[#E46A2A]" />
                              <span>{doc.title}</span>
                            </span>
                            <Download className="h-3.5 w-3.5" />
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {serviceDocs?.cta_text && (
                    <a
                      href={serviceDocs.cta_link || "#contact"}
                      className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#E46A2A] hover:underline"
                    >
                      {serviceDocs.cta_text}
                    </a>
                  )}
                </div>
              )}
          </div>
        </div>
      </div>
      );
  }
