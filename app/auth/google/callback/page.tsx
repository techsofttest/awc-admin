"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "@/context/AuthContext";

function GoogleCallbackHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { loginWithToken } = useAuthContext();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = searchParams.get("token");
    const err = searchParams.get("error");

    if (err) {
      const messages: Record<string, string> = {
        google_not_configured:
          "Google Login is not configured yet. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in backend/.env.",
        google_cancelled: "Google sign-in was cancelled.",
        google_token_failed: "Could not verify Google sign-in token.",
        google_profile_failed: "Could not retrieve your Google profile.",
        google_email_missing: "No email address was returned by Google.",
      };
      setError(messages[err] || "Google sign-in failed.");
      return;
    }

    if (!token) {
      setError("Missing authentication token.");
      return;
    }

    loginWithToken(token)
      .then(() => {
        router.replace("/profile");
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Unable to complete Google sign-in.");
      });
  }, [searchParams, loginWithToken, router]);

  if (error) {
    return (
      <div className="mx-auto max-w-md rounded-sm border border-[#E5E1D8] bg-white p-8 text-center shadow-sm">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
          Google Sign-In
        </h1>
        <p className="mt-3 text-sm text-red-600">{error}</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-sm bg-[#E46A2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C95720]"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md rounded-sm border border-[#E5E1D8] bg-white p-8 text-center shadow-sm">
      <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
        Signing you in...
      </h1>
      <p className="mt-2 text-xs text-[#747773]">
        Completing your Google authentication with AWC.
      </p>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#F4F2ED] px-6 py-16">
      <Suspense fallback={<div className="text-sm text-[#747773]">Loading...</div>}>
        <GoogleCallbackHandler />
      </Suspense>
    </main>
  );
}

