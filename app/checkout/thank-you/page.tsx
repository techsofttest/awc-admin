"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Package, ShieldCheck } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { API_BASE, applyImageFallback, getImageWithFallback } from "@/lib/api";

interface OrderItemRecord {
  id: number;
  product_name: string;
  product_code: string | null;
  product_image: string | null;
  unit_price: number;
  quantity: number;
  line_total: number;
  product?: {
    id: number;
    image: string | null;
    image_url: string | null;
  } | null;
}

interface OrderRecord {
  id: number;
  order_number: string;
  transaction_id: string;
  status: string;
  payment_method: string;
  shipping_method: string;
  subtotal: number;
  shipping_fee: number;
  total_amount: number;
  company: string | null;
  contact_name: string;
  email: string;
  phone: string;
  address: string;
  address_line2: string | null;
  city: string;
  state: string | null;
  postal_code: string;
  country: string;
  created_at: string;
  items: OrderItemRecord[];
}

function formatPaymentMode(mode: string): string {
  switch (mode) {
    case "po":
      return "Purchase Order";
    case "wire":
      return "Wire Transfer";
    case "card":
      return "Corporate Card";
    default:
      return mode.toUpperCase();
  }
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderRef = searchParams.get("order") || searchParams.get("txn") || "";
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderRef) {
      setLoading(false);
      return;
    }

    let active = true;
    fetch(`${API_BASE}/api/v1/orders/${encodeURIComponent(orderRef)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active) return;
        setOrder(payload?.data ? (payload.data as OrderRecord) : null);
      })
      .catch(() => {
        if (active) setOrder(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderRef]);

  if (loading) {
    return <div className="min-h-[60vh] bg-[#F4F2ED]" />;
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Order Confirmation
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          We could not retrieve the order details.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-sm bg-[#E46A2A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#C95720]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-10 lg:px-10 lg:py-14">
      <div className="rounded-md border border-[#E5E1D8] bg-white p-6 shadow-sm sm:p-10">
        {/* Confirmation Header */}
        <div className="flex flex-col items-center border-b border-[#E5E1D8] pb-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
            Thank you for your order!
          </h1>
          <p className="mt-2 max-w-lg text-sm text-[#747773]">
            Your order <span className="font-mono font-semibold text-[#25282A]">{order.order_number}</span> has been received and recorded.
          </p>
        </div>

        {/* Key Transaction Summary Grid */}
        <div className="grid gap-4 border-b border-[#E5E1D8] py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm bg-[#F4F2ED]/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747773]">
              Transaction ID
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#25282A]">
              {order.transaction_id}
            </p>
          </div>
          <div className="rounded-sm bg-[#F4F2ED]/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747773]">
              Status
            </p>
            <p className="mt-1 inline-block rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
              {order.status}
            </p>
          </div>
          <div className="rounded-sm bg-[#F4F2ED]/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747773]">
              Total Amount
            </p>
            <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#E46A2A]">
              ${order.total_amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="rounded-sm bg-[#F4F2ED]/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747773]">
              Mode of Payment
            </p>
            <p className="mt-1 text-sm font-semibold text-[#25282A]">
              {formatPaymentMode(order.payment_method)}
            </p>
          </div>
        </div>

        {/* Ordered Items & Shipping Address */}
        <div className="grid gap-8 py-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25282A]">
              <Package className="h-4 w-4 text-[#E46A2A]" />
              <span>Ordered Items ({order.items.length})</span>
            </h2>

            <div className="mt-4 divide-y divide-[#E5E1D8] rounded-sm border border-[#E5E1D8]">
              {order.items.map((item) => {
                const { src, fallbackSrc } = getImageWithFallback(
                  item.product?.image || item.product_image,
                  item.product?.image_url
                );
                return (
                  <div key={item.id} className="flex items-center justify-between gap-4 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      {src && (
                        <img
                          src={src}
                          alt={item.product_name}
                          onError={(e) => applyImageFallback(e, fallbackSrc)}
                          className="h-12 w-14 shrink-0 rounded-xs bg-[#EAE8E2] object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#25282A]">
                          {item.product_name}
                        </p>
                        <p className="text-xs text-[#747773]">
                          {item.product_code ? `${item.product_code} • ` : ""}
                          Qty: {item.quantity} &times; ${item.unit_price.toLocaleString("en-US")}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#25282A]">
                      ${item.line_total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#747773]">
                <span>Subtotal</span>
                <span>${order.subtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-[#747773]">
                <span>
                  Shipping ({order.shipping_method === "express" ? "Expedited Dedicated Carrier" : "Standard Industrial Freight"})
                </span>
                <span>${order.shipping_fee.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between border-t border-[#E5E1D8] pt-2 font-bold text-[#25282A]">
                <span>Total Paid / Due</span>
                <span className="text-[#E46A2A]">
                  ${order.total_amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25282A]">
              <ShieldCheck className="h-4 w-4 text-[#E46A2A]" />
              <span>Delivery Address</span>
            </h2>
            <div className="mt-4 space-y-1 rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/40 p-4 text-xs leading-5 text-[#25282A]">
              <p className="text-sm font-semibold">{order.contact_name}</p>
              {order.company && <p className="text-[#747773]">{order.company}</p>}
              <p className="pt-2">{order.address}</p>
              {order.address_line2 && <p>{order.address_line2}</p>}
              <p>
                {order.city}
                {order.state ? `, ${order.state}` : ""} {order.postal_code}
              </p>
              <p>{order.country}</p>
              <p className="pt-2 text-[#747773]">{order.email}</p>
              <p className="text-[#747773]">{order.phone}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#E5E1D8] pt-6">
          <Link
            href="/products"
            className="rounded-sm bg-[#E46A2A] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#C95720]"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="rounded-sm border border-[#E5E1D8] bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors hover:border-[#25282A]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Checkout", href: "/checkout" },
          { label: "Thank You" },
        ]}
      />
      <Suspense fallback={<div className="min-h-[60vh] bg-[#F4F2ED]" />}>
        <ThankYouContent />
      </Suspense>
    </main>
  );
}

