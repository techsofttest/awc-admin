"use client";

import { useState } from "react";
import { MailCheck, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import {
  useAuthContext,
  VerificationRequiredError,
} from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { API_BASE } from "@/lib/api";

type AuthMode = "login" | "register";

export default function LoginModal() {
  const {
    loginModalOpen,
    closeLoginModal,
    loginWithEmail,
    registerUser,
    verifyEmailOtp,
    resendEmailOtp,
  } = useAuthContext();

  const [mode, setMode] = useState<AuthMode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const [verifyEmail, setVerifyEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loginModalOpen) return null;

  const resetFeedback = () => {
    setError(null);
    setInfoMsg(null);
  };

    const handleAuthSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setInfoMsg(null);
      setSubmitting(true);

      try {
        if (mode === "register") {
            const res = await registerUser({
              name: fullName.trim(),
              email: email.trim(),
              password,
              company: company.trim() || undefined,
              phone: phone.trim() || undefined,
            });

            if(res.requiresVerification) {
            setVerifyEmail(res.email);
            setOtp("");
            setDevOtpHint(res.devOtp ?? null);
            setInfoMsg(
              res.message ||
              `A 6-digit verification OTP has been sent to ${res.email}.`
            );
            return;
          }
        } else {
          await loginWithEmail(email.trim(), password);
        }
        closeLoginModal();
      } catch (err) {
        if (err instanceof VerificationRequiredError) {
          setVerifyEmail(err.email);
          setOtp("");
          setDevOtpHint(err.devOtp ?? null);
          setInfoMsg(err.message);
        } else {
          setError(err instanceof Error ? err.message : "Authentication failed.");
        }
      } finally {
        setSubmitting(false);
      }
    };

      const handleVerifySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!verifyEmail) return;
        setError(null);
        setSubmitting(true);

        try {
          await verifyEmailOtp(verifyEmail, otp.trim());
          setVerifyEmail(null);
          setOtp("");
          setDevOtpHint(null);
          setInfoMsg(null);
          closeLoginModal();
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "OTP verification failed."
          );
        } finally {
          setSubmitting(false);
        }
      };

      const handleResendOtp = async () => {
        if (!verifyEmail || resending) return;
        setError(null);
        setResending(true);

        try {
          const res = await resendEmailOtp(verifyEmail);
          setDevOtpHint(res.devOtp ?? null);
          setInfoMsg(
            res.message || `A new verification OTP has been sent to ${verifyEmail}.`
          );
        } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to resend OTP.");
        } finally {
          setResending(false);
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
                  {verifyEmail
                    ? "Verify Email"
                    : mode === "login"
                      ? "Login"
                      : "Looks like you're new here!"}
                </h2>
                <p className="mt-3 text-xs leading-5 text-white/75">
                  {verifyEmail
                    ? "Enter the 6-digit verification code sent to your email address to activate your account."
                    : mode === "login"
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

              {error && (
                <div className="mb-4 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              )}

                  {infoMsg && (
                    <div className="mb-4 rounded-sm border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                      {infoMsg}
                    </div>
                  )}

                    {verifyEmail ? (
                      <form onSubmit={handleVerifySubmit} className="space-y-4">
                        <div className="flex items-center gap-2.5 text-[#25282A]">
                          <MailCheck className="h-5 w-5 text-[#E46A2A]" />
                          <div>
                            <h3 className="text-sm font-semibold">
                              Email Verification Required
                            </h3>
                            <p className="text-xs text-[#747773]">
                              Code sent to <span className="font-medium text-[#25282A]">{verifyEmail}</span>
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#747773]">
                            Enter 6-Digit Email OTP *
                            {devOtpHint && (
                              <span className="ml-2 font-mono text-[#E46A2A]">
                                (Dev OTP: {devOtpHint})
                              </span>
                            )}
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={10}
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="123456"
                            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm tracking-widest text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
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
                          {submitting ? "Verifying..." : "Verify & Complete Sign Up"}
                        </Button>

                        <div className="flex items-center justify-between pt-1 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setVerifyEmail(null);
                              setOtp("");
                              setDevOtpHint(null);
                              resetFeedback();
                            }}
                            className="text-[#747773] hover:text-[#25282A]"
                          >
                            &larr; Back
                          </button>
                          <button
                            type="button"
                            disabled={resending}
                            onClick={handleResendOtp}
                            className="font-semibold text-[#E46A2A] hover:underline disabled:opacity-60"
                          >
                            {resending ? "Sending..." : "Resend OTP"}
                          </button>
                        </div>
                      </form>
                    ) : (
                        <>
                          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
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
                    Password *{" "}
                    {mode === "register" && (
                      <span className="text-[11px] font-normal">
                        (min. 8 characters)
                      </span>
                    )}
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

                        {/* Divider */}
                        <div className="my-5 flex items-center gap-3 text-[11px] text-[#747773]">
                          <span className="h-px flex-1 bg-[#E5E1D8]" />
                          <span>OR</span>
                          <span className="h-px flex-1 bg-[#E5E1D8]" />
                        </div>

                            {/* Google Login Button */ }
                            < button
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
                  </>
          )}
                </div>
      </div>
          </div>
          );
}
