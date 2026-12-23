import { CreditCard, FileText, Landmark } from "lucide-react";

export type ShippingMethod = "standard" | "express";
export type PaymentMethod = "po" | "wire" | "card";

type CheckoutMethodSelectorsProps = {
  shippingMethod: ShippingMethod;
  onChangeShipping: (method: ShippingMethod) => void;
  standardFee?: number;
  expressFee?: number;
  paymentMethod: PaymentMethod;
  onChangePayment: (method: PaymentMethod) => void;
};

export default function CheckoutMethodSelectors({
  shippingMethod,
  onChangeShipping,
  standardFee,
  expressFee,
  paymentMethod,
  onChangePayment,
}: CheckoutMethodSelectorsProps) {
  return (
    <>
      {/* 2. Freight & Shipping Method */}
      <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
          2. Freight & Delivery Method
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors ${shippingMethod === "standard"
                ? "border-[#E46A2A] bg-[#E46A2A]/5"
                : "border-[#E5E1D8] hover:border-[#747773]"
              }`}
          >
            <input
              type="radio"
              name="shipping"
              checked={shippingMethod === "standard"}
              onChange={() => onChangeShipping("standard")}
              className="mt-1 accent-[#E46A2A]"
            />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#25282A]">
                    Standard Industrial Freight
                  </p>
                  {typeof standardFee === "number" && (
                    <span className="text-xs font-semibold text-[#E46A2A]">
                      ${standardFee.toLocaleString("en-US")}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#747773]">
                  Palletized / crated LTL delivery (5–10 business days)
                </p>
              </div>
          </label>

          <label
            className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors ${shippingMethod === "express"
                ? "border-[#E46A2A] bg-[#E46A2A]/5"
                : "border-[#E5E1D8] hover:border-[#747773]"
              }`}
          >
            <input
              type="radio"
              name="shipping"
              checked={shippingMethod === "express"}
              onChange={() => onChangeShipping("express")}
              className="mt-1 accent-[#E46A2A]"
            />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#25282A]">
                    Expedited Dedicated Carrier
                  </p>
                  {typeof expressFee === "number" && (
                    <span className="text-xs font-semibold text-[#E46A2A]">
                      ${expressFee.toLocaleString("en-US")}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#747773]">
                  Priority dispatch for urgent plant downtime (2–4 days)
                </p>
              </div>
          </label>
        </div>
      </div>

      {/* 3. Payment Method */}
      <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
          3. Payment & Settlement Method
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label
            className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${paymentMethod === "po"
                ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
              }`}
          >
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "po"}
              onChange={() => onChangePayment("po")}
              className="accent-[#E46A2A]"
            />
            <FileText className="h-4 w-4 text-[#E46A2A]" />
            <span>Purchase Order</span>
          </label>

          <label
            className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${paymentMethod === "wire"
                ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
              }`}
          >
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "wire"}
              onChange={() => onChangePayment("wire")}
              className="accent-[#E46A2A]"
            />
            <Landmark className="h-4 w-4 text-[#E46A2A]" />
            <span>Wire Transfer</span>
          </label>

          <label
            className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${paymentMethod === "card"
                ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
              }`}
          >
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "card"}
              onChange={() => onChangePayment("card")}
              className="accent-[#E46A2A]"
            />
            <CreditCard className="h-4 w-4 text-[#E46A2A]" />
            <span>Corporate Card</span>
          </label>
        </div>
      </div>
    </>
  );
}
