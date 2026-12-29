"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { API_BASE } from "@/lib/api";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isEmailValid =
    email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneDigits = phone.replace(/\D/g, "");
  const isPhoneValid =
    phone.trim() === "" ||
    (/^\+?[\d\s\-()]+$/.test(phone.trim()) &&
      phoneDigits.length >= 7 &&
      phoneDigits.length <= 15);

  return (
    <div className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
      {submitted ? (
        <div className="py-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
            Message Sent
          </h2>
          <p className="mt-2 text-sm text-[#747773]">
            Thank you for contacting AWC. Our engineering desk will get back to
            you shortly.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="secondary"
              color="dark"
              size="sm"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setCompany("");
                setEmail("");
                setPhone("");
                setSubject("");
                setMessage("");
              }}
            >
              Send Another Message
            </Button>
          </div>
        </div>
      ) : (
        <form
            onSubmit = { async(e) => {
        e.preventDefault();
      if (submitting) return;
      setError(null);
      setSubmitting(true);
      try {
              const res = await fetch(`${API_BASE}/api/v1/inquiries`, {
        method: "POST",
      headers: {
        "Content-Type": "application/json",
      Accept: "application/json",
                },
      body: JSON.stringify({
        name: name.trim(),
      company: company.trim() || null,
      email: email.trim(),
      phone: phone.trim() || null,
      subject: subject.trim() || "Contact Form Inquiry",
      message: message.trim(),
                }),
              });
              const payload = await res.json().catch(() => null);
      if (!res.ok) {
                throw new Error(payload?.message || "Unable to send your message.");
              }
      setSubmitted(true);
            } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to send message.");
            } finally {
        setSubmitting(false);
            }
          }}
      className="grid gap-4 sm:grid-cols-2"
        >
      {error && (
        <div className="sm:col-span-2 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}
      <div>
        <label className="block text-xs font-medium text-[#747773]">
          Full Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#747773]">
          Company Name
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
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
          Phone Number
        </label>
        <input
          type="tel"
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

      <div className="sm:col-span-2">
        <label className="block text-xs font-medium text-[#747773]">
          Subject *
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Equipment inquiry, RFQ, or service request"
          className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] placeholder:text-[#747773]/60 focus:border-[#E46A2A] focus:outline-none"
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
          placeholder="Tell us about your lifting capacity, span, or service requirements..."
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
          className="w-full justify-center sm:w-auto sm:min-w-[200px]"
        >
          Send Message
        </Button>
      </div>
    </form>
  )
}
    </div >
  );
}
