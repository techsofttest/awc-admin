"use client";

import { ShieldCheck, Truck } from "lucide-react";
import { CartItem } from "@/context/CartContext";
import { getProductMeta } from "@/data/products";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";
import {
  PaymentMethod,
  ShippingMethod,
} from "@/components/checkout/CheckoutMethodSelectors";

type CheckoutOrderSummaryProps = {
  items: CartItem[];
  totalUnits: number;
  shippingMethod: ShippingMethod;
  standardFee?: number;
  expressFee?: number;
  paymentMethod: PaymentMethod;
};

export default function CheckoutOrderSummary({
  items,
  totalUnits,
  shippingMethod,
  standardFee = 0,
  expressFee = 0,
  paymentMethod,
}: CheckoutOrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => {
    const raw = getProductMeta(item.product).price.replace(/[^0-9.]/g, "");
    const unitPrice = Number.parseFloat(raw) || 0;
    return sum + unitPrice * item.quantity;
  }, 0);
  const shippingFee = shippingMethod === "express" ? expressFee : standardFee;
  const total = subtotal + shippingFee;

  return (
    <aside className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
        Order Summary ({totalUnits})
      </h2>

      {/* Compact Order Items */}
      <div className="custom-scrollbar mt-4 h-56 divide-y divide-[#E5E1D8] overflow-y-auto border-b border-[#E5E1D8] pr-1 pb-3">
        {items.map(({ product, quantity }) => {
          const meta = getProductMeta(product);
          const { src: imgSrc, fallbackSrc } = getImageWithFallback(product.image, product.imageUrl);
          return (
            <div
              key={product.id}
              className="flex items-center justify-between gap-3 py-2.5 first:pt-0"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {imgSrc && (
                  <img
                    src={imgSrc}
                    alt={product.name}
                    onError={(e) => applyImageFallback(e, fallbackSrc)}
                    className="h-10 w-12 shrink-0 rounded-xs bg-[#EAE8E2] object-cover"
                  />
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#25282A]">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-[#747773]">Qty: {quantity}</p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-semibold text-[#25282A]">
                {meta.price}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 border-b border-[#E5E1D8] pb-4 text-sm">
        <div className="flex justify-between text-[#747773]">
          <span>Freight method</span>
          <span className="font-medium text-[#25282A]">
            {shippingMethod === "standard"
              ? "Standard Freight"
              : "Expedited Carrier"}
          </span>
        </div>
        <div className="flex justify-between text-[#747773]">
          <span>Settlement</span>
          <span className="font-medium uppercase text-[#25282A]">
            {paymentMethod}
          </span>
        </div>
        <div className="flex justify-between pt-2 text-[#747773]">
          <span>Subtotal</span>
          <span className="font-medium text-[#25282A]">
            ${subtotal.toLocaleString("en-US")}
          </span>
        </div>
        <div className="flex justify-between text-[#747773]">
          <span>Shipping fee</span>
          <span className="font-medium text-[#25282A]">
            ${shippingFee.toLocaleString("en-US")}
          </span>
        </div>
        <div className="flex justify-between pt-2 text-base font-bold text-[#25282A]">
          <span>Total</span>
          <span>${total.toLocaleString("en-US")}</span>
        </div>
      </div>

      <div className="space-y-2.5 pt-4 text-xs text-[#747773]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>AWC Trade & Engineering Assurance</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>Insured industrial freight & tracking</span>
        </div>
      </div>
    </aside>
  );
}
