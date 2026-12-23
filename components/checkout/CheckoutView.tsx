"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useCartContext } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { API_BASE } from "@/lib/api";
import CheckoutStatusState from "@/components/checkout/CheckoutStatusState";
import CheckoutAddressForm, {
  CheckoutAddressFormValues,
} from "@/components/checkout/CheckoutAddressForm";
import CheckoutMethodSelectors, {
  PaymentMethod,
  ShippingMethod,
} from "@/components/checkout/CheckoutMethodSelectors";
import CheckoutOrderSummary from "@/components/checkout/CheckoutOrderSummary";
import OrderSuccessModal from "@/components/checkout/OrderSuccessModal";

export default function CheckoutView() {
  const { selectedItems, clearCart } = useCartContext();
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("po");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [standardFee, setStandardFee] = useState<number>(0);
  const [expressFee, setExpressFee] = useState<number>(0);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/settings`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.flat) return;
        const std = Number.parseFloat(String(payload.flat.shipping_standard_fee ?? ""));
        const exp = Number.parseFloat(String(payload.flat.shipping_express_fee ?? ""));
        if (!Number.isNaN(std)) setStandardFee(std);
        if (!Number.isNaN(exp)) setExpressFee(exp);
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, []);

  const [addressValues, setAddressValues] =
    useState<CheckoutAddressFormValues>({
      company: "",
      taxId: "",
      poNumber: "",
      contactName: "",
      email: "",
      phone: "",
      address: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      deliveryNotes: "",
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (!orderPlaced && selectedItems.length === 0) {
    return <CheckoutStatusState type="empty" />;
  }

  const totalUnits = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-14 lg:px-10">
      <h1 className="mb-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start"
      >
        <div className="min-w-0 space-y-5">
          <CheckoutAddressForm
            values={addressValues}
            onChange={setAddressValues}
          />

          <CheckoutMethodSelectors
            shippingMethod={shippingMethod}
            onChangeShipping={setShippingMethod}
            standardFee={standardFee}
            expressFee={expressFee}
            paymentMethod={paymentMethod}
            onChangePayment={setPaymentMethod}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              color="orange"
              size="lg"
              icon={<ShieldCheck className="h-4 w-4" />}
              iconPosition="left"
              className="w-full justify-center sm:w-auto sm:min-w-[240px]"
            >
              Place Order
            </Button>
          </div>
        </div>

        <CheckoutOrderSummary
          items={selectedItems}
          totalUnits={totalUnits}
          shippingMethod={shippingMethod}
          standardFee={standardFee}
          expressFee={expressFee}
          paymentMethod={paymentMethod}
        />
      </form>

      <OrderSuccessModal isOpen={orderPlaced} />
    </section>
  );
}
