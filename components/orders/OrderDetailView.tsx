"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, ShieldCheck, Truck } from "lucide-react";
import { Order, OrderStatus } from "@/data/orders";
import { getProductMeta } from "@/data/products";
import { toProductSlug } from "@/types/catalogue";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";
import { Button } from "@/components/ui/Button";

type OrderDetailViewProps = {
  order: Order;
};

export default function OrderDetailView({ order }: OrderDetailViewProps) {
  const statusStyles: Record<OrderStatus, string> = {
    Delivered: "border-emerald-200 bg-emerald-50 text-emerald-700",
    "In Transit": "border-amber-200 bg-amber-50 text-amber-800",
    Processing: "border-blue-200 bg-blue-50 text-blue-700",
  };

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-14 lg:px-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
              Order {order.id}
            </h1>
            <span
              className={`rounded-xs border px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${statusStyles[order.status]}`}
            >
              {order.status}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#747773]">
            Placed on {order.date} • {order.paymentMethod}
          </p>
        </div>

        <Button
          href="/profile?tab=orders"
          variant="secondary"
          color="dark"
          size="sm"
          icon={<ArrowLeft className="h-3.5 w-3.5" />}
          iconPosition="left"
        >
          Back to Orders
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        {/* Left Column: Items + Shipping Info */}
        <div className="min-w-0 space-y-5">
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              Equipment Items ({order.items.length})
            </h2>

            <div className="mt-4 divide-y divide-[#E5E1D8]">
              {order.items.map(({ product, quantity, unitPrice }) => {
                const meta = getProductMeta(product);
                const { src: imgSrc, fallbackSrc } = getImageWithFallback(product.image, product.imageUrl);
                return (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <Link
                        href={`/product/${product.slug || toProductSlug(product)}`}
                        className="h-16 w-20 shrink-0 overflow-hidden rounded-xs bg-[#EAE8E2]"
                      >
                        {imgSrc && (
                          <img
                            src={imgSrc}
                            alt={product.name}
                            onError={(e) => applyImageFallback(e, fallbackSrc)}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </Link>
                      <div>
                        <p className="text-[11px] font-medium text-[#747773]">
                          {product.category} • {product.code}
                        </p>
                        <Link
                          href={`/product/${toProductSlug(product)}`}
                          className="mt-0.5 block text-sm font-medium text-[#25282A] hover:text-[#E46A2A] hover:underline"
                        >
                          {meta.fullName}
                        </Link>
                        <p className="mt-1 text-xs text-[#747773]">
                          Qty: {quantity} • Capacity: {product.capacity}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-[#25282A]">
                        ${(unitPrice * quantity).toLocaleString("en-US")}
                      </p>
                      <p className="text-[11px] text-[#747773]">
                        ${unitPrice.toLocaleString("en-US")} / unit
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              Shipping & Facility Details
            </h2>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                <div className="text-xs leading-5 text-[#747773]">
                  <p className="font-semibold text-[#25282A]">
                    {order.shippingAddress.company}
                  </p>
                  <p>{order.shippingAddress.contactName}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.postalCode}
                  </p>
                  <p>{order.shippingAddress.country}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                <div className="text-xs leading-5 text-[#747773]">
                  <p className="font-semibold text-[#25282A]">
                    Freight Method
                  </p>
                  <p>{order.shippingMethod}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
            Order Summary
          </h2>

          <div className="mt-4 space-y-2.5 border-b border-[#E5E1D8] pb-4 text-sm">
            <div className="flex justify-between text-[#747773]">
              <span>Subtotal</span>
              <span className="font-medium text-[#25282A]">
                ${order.subtotal.toLocaleString("en-US")}
              </span>
            </div>
            <div className="flex justify-between text-[#747773]">
              <span>Shipping fee</span>
              <span className="font-medium text-[#25282A]">
                ${order.shippingFee.toLocaleString("en-US")}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold text-[#25282A]">
              <span>Total</span>
              <span>${order.total.toLocaleString("en-US")}</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 text-xs text-[#747773]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>AWC Trade & Engineering Assurance</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
