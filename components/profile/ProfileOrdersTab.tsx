"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Clock, Truck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuthContext } from "@/context/AuthContext";
import { API_BASE, applyImageFallback, getImageWithFallback } from "@/lib/api";

interface ApiOrderItem {
  id: number;
  product_name: string;
  product_code: string | null;
  product_image: string | null;
  quantity: number;
  product?: {
    id: number;
    image: string | null;
    image_url: string | null;
  } | null;
}

interface ApiOrder {
  id: number;
  order_number: string;
  transaction_id: string;
  status: string;
  payment_method: string;
  total_amount: number;
  created_at: string;
  items: ApiOrderItem[];
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case "Delivered":
    case "Confirmed":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "Shipped":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "Cancelled":
      return "border-red-200 bg-red-50 text-red-700";
    default:
      return "border-blue-200 bg-blue-50 text-blue-700";
  }
}

function statusIcon(status: string) {
  switch (status) {
    case "Delivered":
    case "Confirmed":
      return <CheckCircle2 className="h-3 w-3" />;
    case "Shipped":
      return <Truck className="h-3 w-3" />;
    case "Cancelled":
      return <XCircle className="h-3 w-3" />;
    default:
      return <Clock className="h-3 w-3" />;
  }
}

export default function ProfileOrdersTab() {
  const { token } = useAuthContext();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    if (!token) {
      setOrders([]);
      return;
    }

    let active = true;

    fetch(`${API_BASE}/api/v1/my-orders`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !Array.isArray(payload?.data)) return;
        setOrders(payload.data as ApiOrder[]);
      })
      .catch(() => {
        if (active) setOrders([]);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const statuses = Array.from(new Set(orders.map((o) => o.status)));
  const filterTabs = ["All", ...statuses];

  const filteredOrders =
    activeFilter === "All"
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
          Your orders ({filteredOrders.length})
        </h1>
        <Button href="/products" variant="secondary" color="dark" size="sm">
          Start sourcing
        </Button>
      </div>

      {orders.length > 0 && (
        <>
          {/* Status Filter Tabs */}
          <div className="mt-4 flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-3">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              const count =
                tab === "All"
                  ? orders.length
                  : orders.filter((o) => o.status === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#E46A2A] text-white"
                      : "bg-[#F4F2ED] text-[#25282A] hover:bg-[#E5E1D8]"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-5 divide-y divide-[#E5E1D8] rounded-sm border border-[#E5E1D8]">
            {filteredOrders.map((order) => {
              const stackItems = order.items.slice(0, 3);
              const productCount = order.items.length;
              const formattedDate = order.created_at
                ? new Date(order.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "";

              return (
                <Link
                  key={order.id}
                  href={`/checkout/thank-you?order=${encodeURIComponent(order.order_number)}`}
                  className="flex flex-col gap-4 p-4 transition-colors hover:bg-[#F4F2ED]/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    {/* Stacked Product Thumbnails */}
                    <div className="relative h-14 w-16 shrink-0">
                      {stackItems.map((item, idx) => {
                        const offsetClass =
                          idx === 0
                            ? "z-30 translate-x-0 translate-y-0 rotate-0"
                            : idx === 1
                              ? "z-20 translate-x-1.5 -translate-y-1 rotate-3"
                              : "z-10 translate-x-3 -translate-y-2 rotate-6";
                        const { src: imgSrc, fallbackSrc } = getImageWithFallback(
                          item.product?.image || item.product_image,
                          item.product?.image_url
                        );
                        return imgSrc ? (
                          <img
                            key={item.id}
                            src={imgSrc}
                            alt={item.product_name}
                            onError={(e) => applyImageFallback(e, fallbackSrc)}
                            className={`absolute inset-0 h-14 w-16 rounded-xs border border-white bg-[#EAE8E2] object-cover shadow-xs ${offsetClass}`}
                          />
                        ) : null;
                      })}
                    </div>

                    <div className="min-w-0 pl-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-[#25282A]">
                          {order.order_number}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusBadgeClass(order.status)}`}
                        >
                          {statusIcon(order.status)}
                          <span>{order.status}</span>
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#747773]">
                        {formattedDate ? `Ordered: ${formattedDate} • ` : ""}
                        TXN: {order.transaction_id} • {productCount} product
                        {productCount === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="text-sm font-bold text-[#25282A]">
                      ${order.total_amount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E46A2A]">
                      <span>View Details</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
