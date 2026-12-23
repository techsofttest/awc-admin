import { CheckCircle2, ShieldCheck, Truck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";

type CartOrderSummaryProps = {
  selectedCount: number;
  selectedQuantity: number;
  totalPrice: number;
};

export default function CartOrderSummary({
  selectedCount,
  selectedQuantity,
  totalPrice,
}: CartOrderSummaryProps) {
  return (
    <aside className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
        Order Summary
      </h2>

      <div className="mt-4 space-y-2.5 border-b border-[#E5E1D8] pb-4 text-sm">
        <div className="flex justify-between text-[#747773]">
          <span>Selected items</span>
          <span className="font-medium text-[#25282A]">
            {selectedCount} ({selectedQuantity} units)
          </span>
        </div>
        <div className="flex justify-between text-[#747773]">
          <span>Subtotal</span>
          <span className="font-medium text-[#25282A]">
            ${totalPrice.toLocaleString("en-US")}
          </span>
        </div>
        <div className="flex justify-between pt-2 text-base font-bold text-[#25282A]">
          <span>Total</span>
          <span>${totalPrice.toLocaleString("en-US")}</span>
        </div>
        <p className="text-[11px] text-[#747773]">
          Shipping fees are calculated at checkout based on your delivery method.
        </p>
      </div>

      <div className="py-5">
        {selectedCount > 0 ? (
          <Button
            href="/checkout"
            variant="primary"
            color="orange"
            size="md"
            icon={<ShieldCheck className="h-4 w-4" />}
            iconPosition="left"
            className="w-full justify-center"
          >
            Proceed to Checkout ({selectedCount})
          </Button>
        ) : (
          <Button
            type="button"
            variant="primary"
            color="orange"
            size="md"
            disabled
            className="w-full justify-center opacity-50 cursor-not-allowed"
          >
            Select items to checkout
          </Button>
        )}
      </div>

      <div className="space-y-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#747773]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>EN / ISO 9001 certified equipment</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>100% genuine OEM parts & warranty</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>Dedicated industrial freight coordination</span>
        </div>
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>24/7 field service & commissioning</span>
        </div>
      </div>
    </aside>
  );
}
