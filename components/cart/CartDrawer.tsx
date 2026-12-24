"use client";

import Link from "next/link";
import { ShieldCheck, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartContext } from "@/context/CartContext";
import { getProductMeta } from "@/data/products";
import { toProductSlug } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";

export default function CartDrawer() {
  const {
    items,
    totalCount,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCartContext();

  if (!drawerOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const raw = getProductMeta(item.product).price.replace(/[^0-9.]/g, "");
    const unitPrice = Number.parseFloat(raw) || 0;
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Right-Edge Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E1D8] px-5 py-4">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
            Shopping Cart ({totalCount})
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-sm p-1.5 text-[#747773] transition-colors hover:bg-[#F4F2ED] hover:text-[#25282A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="custom-scrollbar flex-1 divide-y divide-[#E5E1D8] overflow-y-auto px-5">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#747773]">
              Your cart is empty.
            </p>
          ) : (
            items.map(({ product, quantity }) => {
              const meta = getProductMeta(product);
              const detailHref = `/product/${product.slug || toProductSlug(product)}`;
              const { src: imgSrc, fallbackSrc } = getImageWithFallback(product.image, product.imageUrl);

              return (
                <div key={product.id} className="flex gap-3 py-4">
                  <Link
                    href={detailHref}
                    onClick={closeDrawer}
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

                  <div className="min-w-0 flex-1">
                    <Link
                      href={detailHref}
                      onClick={closeDrawer}
                      className="line-clamp-2 text-xs font-medium text-[#25282A] hover:text-[#E46A2A] hover:underline"
                    >
                      {meta.fullName}
                    </Link>
                    <p className="mt-0.5 text-[11px] text-[#747773]">
                      {product.code}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#25282A]">
                        {meta.price}
                      </span>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-sm border border-[#E5E1D8] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            className="px-2 py-0.5 text-xs font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-[11px] font-semibold text-[#25282A]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            className="px-2 py-0.5 text-xs font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#747773] hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer: Totals & Actions */}
        <div className="border-t border-[#E5E1D8] bg-[#F4F2ED]/60 px-5 py-4">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between pt-1.5 text-sm font-bold text-[#25282A]">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString("en-US")}</span>
            </div>
            <p className="text-[11px] text-[#747773]">
              Shipping calculated at checkout.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div onClick={closeDrawer}>
              <Button
                href="/cart"
                variant="secondary"
                color="dark"
                size="sm"
                icon={<ShoppingBag className="h-3.5 w-3.5" />}
                iconPosition="left"
                className="w-full justify-center"
              >
                Go to Cart
              </Button>
            </div>
            <div onClick={closeDrawer}>
              <Button
                href="/checkout"
                variant="primary"
                color="orange"
                size="sm"
                icon={<ShieldCheck className="h-3.5 w-3.5" />}
                iconPosition="left"
                className="w-full justify-center"
              >
                Checkout
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
