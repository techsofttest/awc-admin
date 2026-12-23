"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Loader2,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import { Product } from "@/types/catalogue";
import { useCartContext } from "@/context/CartContext";
import { formatUsdPrice } from "@/lib/api";

type ProductOrderSidebarProps = {
  product: Product;
};

export default function ProductOrderSidebar({
  product,
}: ProductOrderSidebarProps) {
  const price = formatUsdPrice(product.price);
  const [quantity, setQuantity] = useState(1);
  const [cartStatus, setCartStatus] = useState<"idle" | "loading" | "added">(
    "idle"
  );
  const { addToCart, openDrawer } = useCartContext();

  const handleAddToCart = () => {
    if (cartStatus !== "idle") return;
    setCartStatus("loading");
    setTimeout(() => {
      addToCart(product, quantity);
      setCartStatus("added");
      openDrawer();
      setTimeout(() => setCartStatus("idle"), 1800);
    }, 450);
  };

  return (
    <aside className="min-w-0 rounded-sm bg-white p-5 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <div className="border-b border-[#E5E1D8] pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
          Shipping & Lead Time
        </p>
        <div className="mt-2 flex items-start gap-2.5 text-sm text-[#25282A]">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>
            {product.availability === "In stock"
              ? "Ready to ship within 3–5 business days"
              : "Custom engineered: 2–4 weeks lead time"}
          </span>
        </div>
      </div>

      {/* Quantity & Subtotal Summary */}
      <div className="space-y-3 border-b border-[#E5E1D8] py-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
            Quantity
          </span>
          <div className="flex items-center rounded-sm border border-[#E5E1D8] bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-9 text-center text-sm font-semibold text-[#25282A]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        {price && (
          <div className="flex items-center justify-between text-xs text-[#747773]">
            <span>Unit price</span>
            <span className="font-semibold text-[#25282A]">{price}</span>
          </div>
        )}
      </div>

      {/* Sticky Primary & Secondary CTAs */}
      <div className="space-y-2.5 py-5">
        <button
          type="button"
          disabled={cartStatus === "loading"}
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E46A2A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C95720] disabled:opacity-80"
        >
          {cartStatus === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : cartStatus === "added" ? (
            <Check className="h-4 w-4" />
          ) : (
            <ShoppingBag className="h-4 w-4" />
          )}
          <span>
            {cartStatus === "loading"
              ? "Adding..."
              : cartStatus === "added"
                ? "Added to Cart"
                : "Add to Cart"}
          </span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#contact"
            className="flex items-center justify-center rounded-full border border-[#25282A] bg-white px-3 py-2.5 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
          >
            Request Quote
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center gap-1.5 rounded-full border border-[#25282A] bg-white px-3 py-2.5 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Chat Desk</span>
          </a>
        </div>
      </div>

      {/* Protections & Compliance */}
      <div className="space-y-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#25282A]">
        <p className="font-semibold text-[#25282A]">
          AWC Engineering Assurance
        </p>
        <div className="flex items-center gap-2 text-[#747773]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>EN / ISO 9001 certified equipment</span>
        </div>
        <div className="flex items-center gap-2 text-[#747773]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>100% genuine OEM parts & warranty</span>
        </div>
        <div className="flex items-center gap-2 text-[#747773]">
          <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>24/7 field service & commissioning</span>
        </div>
      </div>
    </aside>
  );
}
