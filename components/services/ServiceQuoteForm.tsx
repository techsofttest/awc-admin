"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { API_BASE } from "@/lib/api";

interface ApiServiceOption {
  id: number;
  title: string;
}

export default function ServiceQuoteForm() {
  const searchParams = useSearchParams();
  const [servicesList, setServicesList] = useState<ApiServiceOption[]>([]);
  const [serviceName, setServiceName] = useState(searchParams.get("service") ?? "");
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/v1/services`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !Array.isArray(payload?.data)) return;
        const list = payload.data as ApiServiceOption[];
        setServicesList(list);
        setServiceName((prev) => prev || list[0]?.title || "");
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const param = searchParams.get("service");
    if (param) {
      setServiceName(param);
    }
  }, [searchParams]);

  const isEmailValid =
    email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneDigits = phone.replace(/\D/g, "");
  const isPhoneValid =
    phone.trim() === "" ||
    (/^\+?[\d\s\-()]+$/.test(phone.trim()) &&
      phoneDigits.length >= 7 &&
      phoneDigits.length <= 15);

  if (submitted) {
    return (
      <section className="mx-auto max-w-[1600px] px-6 py-14 lg:px-10">
        <div className="mx-auto max-w-lg rounded-sm bg-white p-10 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
            Service Quote Request Sent
          </h1>
          <p className="mt-2 text-sm text-[#747773]">
            Thank you. Our field engineering desk has received your request for{" "}
            <strong className="text-[#25282A]">{serviceName}</strong> and will
            respond shortly.
          </p>
          <div className="mt-6">
            <Button href="/services" variant="primary" color="orange" size="md">
              Back to Services
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-16 lg:px-10">
      <div className="mx-auto max-w-3xl rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-10">
        <h1 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A] sm:text-3xl">
          Request a Service Quote
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          Provide your facility and contact details below to schedule this
          service.
        </p>

        <form
            onSubmit = { async(e) => {
          e.preventDefault();
        if (submitting) return;
        setError(null);
        setSubmitting(true);
        try {
              const composedMessage = [
        `Service: ${serviceName}`,
        location ? `Facility Location: ${location}` : null,
        preferredDate ? `Preferred Date: ${preferredDate}` : null,
        notes ? `Notes: ${notes}` : null,
        ]
        .filter(Boolean)
        .join("\n");

        const res = await fetch(`${API_BASE}/api/v1/inquiries`, {
          method: "POST",
        headers: {
          "Content-Type": "application/json",
        Accept: "application/json",
                },
        body: JSON.stringify({
          name: contactName.trim(),
        company: company.trim() || null,
        email: email.trim(),
        phone: phone.trim() || null,
        subject: `Service Quote: ${serviceName}`,
        message: composedMessage || `Service quote request for ${serviceName}`,
                }),
              });
              const payload = await res.json().catch(() => null);
        if (!res.ok) {
                throw new Error(payload?.message || "Unable to submit service quote.");
              }
        setSubmitted(true);
            } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to submit quote.");
            } finally {
          setSubmitting(false);
            }
          }}
        className="mt-6 grid gap-4 sm:grid-cols-2"
        >
        {error && (
          <div className="sm:col-span-2 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Selected Service *
          </label>
          {servicesList.length > 0 ? (
            <select
              required
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="mt-1 w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/60 px-3 py-2 text-sm font-semibold text-[#25282A] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
            >
              {servicesList.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              required
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="mt-1 w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/60 px-3 py-2 text-sm font-semibold text-[#25282A] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
            />
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Company / Facility Name *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Contact Person *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1 w-full rounded-sm border px-3 py-2 text-sm text-[#25282A] focus:outline-none ${isEmailValid
                ? "border-[#E5E1D8] focus:border-[#E46A2A]"
                : "border-red-500 focus:border-red-500"
              }`}
          />
          {!isEmailValid && (
            <p className="mt-1 text-[11px] text-red-600">
              Please enter a valid email address.
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`mt-1 w-full rounded-sm border px-3 py-2 text-sm text-[#25282A] focus:outline-none ${isPhoneValid
                ? "border-[#E5E1D8] focus:border-[#E46A2A]"
                : "border-red-500 focus:border-red-500"
              }`}
          />
          {!isPhoneValid && (
            <p className="mt-1 text-[11px] text-red-600">
              Please enter a valid phone number (7–15 digits).
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Facility City / Location *
          </label>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Preferred Service Date (Optional)
          </label>
          <input
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Equipment &amp; Scope Details (Optional)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Crane capacity, span, hoist model, or issue description..."
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] placeholder:text-[#747773]/60 focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="pt-2 sm:col-span-2">
          <Button
            type="submit"
            variant="primary"
            color="orange"
            size="md"
            icon={<ShieldCheck className="h-4 w-4" />}
            iconPosition="left"
            className="w-full justify-center sm:w-auto sm:min-w-[220px]"
          >
            Submit Quote Request
          </Button>
        </div>
      </form>
    </div>
    </section >
  );
}
