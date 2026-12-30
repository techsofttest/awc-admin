"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuthContext } from "@/context/AuthContext";
import { API_BASE } from "@/lib/api";

  type ProductQuoteFormProps = {
    productName?: string;
    productCode?: string;
  };

  export default function ProductQuoteForm({
    productName = "",
    productCode = "",
  }: ProductQuoteFormProps) {
    const { user } = useAuthContext();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [requestedProduct, setRequestedProduct] = useState(productName);
    const [company, setCompany] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
    setRequestedProduct(productName);
    setSubmitted(false);
    setError(null);
  }, [productName]);

  useEffect(() => {
    if (!user) return;
    setName((prev) => prev || user.name || "");
    setEmail((prev) => prev || user.email || "");
    setPhone((prev) => prev || user.phone || "");
    setCompany((prev) => prev || user.company || "");
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const productLabel = requestedProduct.trim();
      const subject = productLabel
        ? `Product Quote Request: ${productLabel}`
        : "Product Quote Request";
      const composedMessage = productLabel
          ? `Requested Product: ${productLabel}${productCode ? ` (${productCode})` : ""}\n\n${message.trim()}`
          : message.trim();

      const res = await fetch(`${API_BASE}/api/v1/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          company: company.trim() || null,
          product_code: productCode || null,
          subject,
          message: composedMessage,
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(
          payload?.message ||
          "Unable to send your quote request. Please try again."
        );
      }

      setSubmitted(true);
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit quote request."
      );
    } finally {
      setSubmitting(false);
    }
  };

            return (
            <section
              id="request-quote"
              className="scroll-mt-36 border-t border-[#E5E1D8] bg-[#F4F2ED] py-12 lg:py-16"
            >
              <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
                {submitted ? (
          <div className="mx-auto max-w-2xl rounded-sm bg-white p-8 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
              Quote Request Sent
            </h2>
            <p className="mt-2 text-sm text-[#747773]">
              Thank you. Our sales and engineering team has received your quote
              request
              {requestedProduct ? (
                <>
                  {" "}
                  for{" "}
                  <strong className="text-[#25282A]">{requestedProduct}</strong>
                </>
              ) : null}{" "}
              and will respond shortly.
            </p>
            <div className="mt-6">
              <Button
                type="button"
                variant="secondary"
                color="dark"
                size="sm"
                onClick={() => setSubmitted(false)}
              >
                Send Another Request
              </Button>
            </div>
          </div>
            ) : (
            <div className="mx-auto max-w-3xl rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-10">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A] sm:text-3xl">
                Request a Quote
              </h2>
              <p className="mt-2 text-sm text-[#747773]">
                Complete the form below and our engineering desk will prepare a
                tailored quotation for this product.
              </p>

                  {error && (
                    <div className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#747773]">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                      />
                    </div>

                      <div>
                        <label className="block text-xs font-medium text-[#747773]">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 234-5678"
                          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#747773]">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#747773]">
                          Company Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Your company or facility name"
                          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-[#747773]">
                          Requested Product *
                        </label>
                        <input
                          type="text"
                          required
                          value={requestedProduct}
                          onChange={(e) => setRequestedProduct(e.target.value)}
                          placeholder="Product name or model code"
                          className="mt-1 w-full rounded-sm border border-[#E5E1D8] bg-[#FAF9F6] px-3 py-2 text-sm font-medium text-[#25282A] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-[#747773]">
                          Message *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about required quantity, capacity, lift height, power supply, or delivery timeline..."
                          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                        />
                      </div>

                        <div className="pt-2 sm:col-span-2">
                          <Button
                            type="submit"
                            variant="primary"
                            color="orange"
                            size="md"
                            disabled={submitting}
                            icon={<Send className="h-4 w-4" />}
                            iconPosition="left"
                          >
                            {submitting ? "Sending Request..." : "Submit Quote Request"}
                          </Button>
                        </div>
                    </form>
                </div>
        )}
            </div>
          </section>
          );
}
