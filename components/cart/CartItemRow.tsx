"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { CartItem } from "@/context/CartContext";
import { getProductMeta } from "@/data/products";
import { toProductSlug } from "@/types/catalogue";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";

type CartItemRowProps = {
  item: CartItem;
  onToggleSelect: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
};

export default function CartItemRow({
  item,
  onToggleSelect,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity, selected } = item;
  const meta = getProductMeta(product);
  const detailHref = `/product/${product.slug || toProductSlug(product)}`;
  const { src: imgSrc, fallbackSrc } = getImageWithFallback(product.image, product.imageUrl);

  return (
    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggleSelect(product.id)}
          className="mt-2 h-4 w-4 shrink-0 rounded-xs accent-[#E46A2A]"
          aria-label={`Select ${product.name}`}
        />

        <Link
          href={detailHref}
          className="h-20 w-24 shrink-0 overflow-hidden rounded-xs bg-[#EAE8E2]"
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

        <div className="min-w-0">
          <span className="text-[11px] font-medium text-[#747773]">
            {product.categoryName || product.category}
          </span>
          <Link
            href={detailHref}
            className="mt-0.5 line-clamp-2 block text-sm font-medium leading-snug text-[#222222]/90 hover:text-[#E46A2A] hover:underline"
          >
            {meta.fullName}
          </Link>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#747773]">
            <span>
              Brand:{" "}
              <span className="font-semibold text-[#25282A]">{meta.brand}</span>
            </span>
            <span>
              Code:{" "}
              <span className="font-medium text-[#25282A]">
                {product.code}
              </span>
            </span>
            <span>
              Capacity:{" "}
              <span className="font-medium text-[#25282A]">
                {product.capacity}
              </span>
            </span>
            <span>
              Lift:{" "}
              <span className="font-medium text-[#25282A]">
                {product.lift}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Price, Quantity Stepper & Bottom-Right Remove */}
      <div className="flex shrink-0 flex-col items-end justify-between gap-3 pl-8 sm:self-stretch sm:pl-0">
        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="whitespace-nowrap text-sm font-bold text-[#25282A]">
              {meta.price}
            </p>
            <p className="text-[11px] text-[#747773]">per unit</p>
          </div>

          <div className="flex items-center rounded-sm border border-[#E5E1D8] bg-white">
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              className="px-2.5 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-xs font-semibold text-[#25282A]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              className="px-2.5 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#747773] transition-colors hover:text-red-600"
          aria-label={`Remove ${product.name}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}
