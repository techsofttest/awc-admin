"use client";

import { useState } from "react";
import { Smartphone, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useAuthContext } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { API_BASE } from "@/lib/api";

type AuthMode = "login" | "register";
type LoginMethod = "password" | "otp";

export default function LoginModal() {
  const {
    loginModalOpen,
    closeLoginModal,
    loginWithEmail,
    registerUser,
    requestOtp,
    verifyOtp,
  } = useAuthContext();

  const [mode, setMode] = useState<AuthMode>("login");
  const [method, setMethod] = useState<LoginMethod>("password");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loginModalOpen) return null;

  const resetFeedback = () => {
    setError(null);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (mode === "register") {
        await registerUser({
          name: fullName.trim(),
          email: email.trim(),
          password,
          company: company.trim() || undefined,
          phone: phone.trim() || undefined,
        });
      } else {
        await loginWithEmail(email.trim(), password);
      }
      closeLoginModal();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (!otpSent) {
        const res = await requestOtp(mobile.trim());
        setOtpSent(true);
        setDevOtpHint(res.devOtp ?? null);
      } else {
        await verifyOtp(mobile.trim(), otp.trim());
        closeLoginModal();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "OTP verification failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API_BASE}/api/v1/auth/google/redirect`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={closeLoginModal}
        aria-hidden="true"
      />

      {/* 2-Column Modal */}
      <div className="relative z-10 grid w-full max-w-2xl overflow-hidden rounded-sm bg-white shadow-2xl md:grid-cols-[240px_1fr]">
        {/* Left Brand Panel */}
        <div className="hidden flex-col justify-between bg-[#25282A] p-7 text-white md:flex">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold">
              {mode === "login" ? "Login" : "Looks like you're new here!"}
            </h2>
            <p className="mt-3 text-xs leading-5 text-white/75">
              {mode === "login"
                ? "Get access to your industrial orders, saved facility addresses, and technical quotes."
                : "Sign up with your business details to start sourcing cranes, hoists, and OEM parts."}
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 text-[11px] text-white/60">
            AWC Industrial Supply
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={closeLoginModal}
            aria-label="Close login modal"
            className="absolute right-4 top-4 rounded-sm p-1 text-[#747773] hover:bg-[#F4F2ED] hover:text-[#25282A]"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Method Switcher (Email & Password vs Mobile OTP) */}
          {mode === "login" && (
            <div className="mb-5 flex gap-4 border-b border-[#E5E1D8] text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMethod("password");
                  setOtpSent(false);
                  setDevOtpHint(null);
                  resetFeedback();
                }}
                className={`pb-2.5 transition-colors ${method === "password"
                  ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                  : "text-[#747773] hover:text-[#25282A]"
                  }`}
              >
                Email &amp; Password
              </button>
              <button
                type="button"
                onClick={() => {
                  setMethod("otp");
                  resetFeedback();
                }}
                className={`flex items-center gap-1.5 pb-2.5 transition-colors ${method === "otp"
                  ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                  : "text-[#747773] hover:text-[#25282A]"
                  }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile OTP</span>
              </button>
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          {mode === "register" || method === "password" ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-3.5">
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#747773]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#747773]">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="AWC Industrial"
                        className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#747773]">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 234-5678"
                        className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@company.com"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Password * {mode === "register" && <span className="text-[11px] font-normal">(min. 8 characters)</span>}
                </label>
                <input
                  type="password"
                  required
                  minLength={mode === "register" ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                color="orange"
                size="md"
                disabled={submitting}
                className="w-full justify-center disabled:opacity-60"
              >
                {submitting
                  ? "Please wait..."
                  : mode === "login"
                    ? "Login"
                    : "Create Account"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              {otpSent && (
                <div>
                  <label className="block text-xs font-medium text-[#747773]">
                    Enter 6-Digit OTP
                    {devOtpHint && (
                      <span className="ml-2 font-mono text-[#E46A2A]">(Dev OTP: {devOtpHint})</span>
                    )}
                  </label>
                  <input
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm tracking-widest text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                  />
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                color="orange"
                size="md"
                disabled={submitting}
                className="w-full justify-center disabled:opacity-60"
              >
                {submitting
                  ? "Please wait..."
                  : otpSent
                    ? "Verify & Login"
                    : "Request OTP"}
              </Button>
            </form>
          )}

          {/* Divider */}
          <div className="my-5 flex items-center gap-3 text-[11px] text-[#747773]">
            <span className="h-px flex-1 bg-[#E5E1D8]" />
            <span>OR</span>
            <span className="h-px flex-1 bg-[#E5E1D8]" />
          </div>

          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-[#E5E1D8] bg-white px-4 py-2.5 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
          >
            <FcGoogle className="h-4 w-4" />
            <span>Continue with Google</span>
          </button>

          {/* Register / Login Toggle */}
          <div className="mt-6 text-center text-xs">
            {mode === "login" ? (
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  resetFeedback();
                }}
                className="font-semibold text-[#E46A2A] hover:underline"
              >
                New to AWC? Create an account
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  resetFeedback();
                }}
                className="font-semibold text-[#E46A2A] hover:underline"
              >
                Existing User? Log in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
