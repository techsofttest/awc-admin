"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useCartContext } from "@/context/CartContext";
import { useAuthContext } from "@/context/AuthContext";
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

export default function CheckoutView() {
  const router = useRouter();
  const { selectedItems, clearCart } = useCartContext();
  const { user, token, loginWithToken } = useAuthContext();
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("po");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [standardFee, setStandardFee] = useState<number>(0);
  const [expressFee, setExpressFee] = useState<number>(0);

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

  useEffect(() => {
    if (!user) return;
    setAddressValues((prev) => ({
      ...prev,
      company: prev.company || user.company || "",
      taxId: prev.taxId || user.taxId || "",
      contactName: prev.contactName || user.name || "",
      email: prev.email || user.email || "",
      phone: prev.phone || user.phone || "",
      address: prev.address || user.address || "",
      addressLine2: prev.addressLine2 || user.addressLine2 || "",
      city: prev.city || user.city || "",
      state: prev.state || user.state || "",
      postalCode: prev.postalCode || user.postalCode || "",
      country: prev.country || user.country || "",
    }));
  }, [user]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch(`${API_BASE}/api/v1/orders`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          company: addressValues.company || null,
          tax_id: addressValues.taxId || null,
          po_number: addressValues.poNumber || null,
          contact_name: addressValues.contactName,
          email: addressValues.email,
          phone: addressValues.phone,
          address: addressValues.address,
          address_line2: addressValues.addressLine2 || null,
          city: addressValues.city,
          state: addressValues.state || null,
          postal_code: addressValues.postalCode,
          country: addressValues.country,
          delivery_notes: addressValues.deliveryNotes || null,
          shipping_method: shippingMethod,
          payment_method: paymentMethod,
          items: selectedItems.map((item) => ({
            product_id: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.data) {
        throw new Error(
          payload?.message || "Unable to place your order. Please check your details."
        );
      }

      const order = payload.data as {
        order_number: string;
        transaction_id: string;
      };

      if (user && token && !user.address && !user.city) {
        await loginWithToken(token);
      }

      clearCart();
      router.push(
        `/checkout/thank-you?order=${encodeURIComponent(order.order_number)}&txn=${encodeURIComponent(order.transaction_id)}`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to place order.");
      setSubmitting(false);
    }
  };

  if (selectedItems.length === 0 && !submitting) {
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

      {error && (
        <div className="mb-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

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
              disabled={submitting}
              icon={<ShieldCheck className="h-4 w-4" />}
              iconPosition="left"
              className="w-full justify-center sm:w-auto sm:min-w-[240px] disabled:opacity-60"
            >
              {submitting ? "Placing Order..." : "Place Order"}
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
    </section>
  );
}
