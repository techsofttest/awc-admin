"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { API_BASE } from "@/lib/api";

export type AuthUser = {
  id?: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  taxId?: string;
  address?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  avatar?: string | null;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  company?: string;
  phone?: string;
};

export class VerificationRequiredError extends Error {
  email: string;
  devOtp?: string;
  constructor(message: string, email: string, devOtp?: string) {
    super(message);
    this.email = email;
    this.devOtp = devOtp;
  }
}

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  initials: string;
  loginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  login: (user?: Partial<AuthUser>) => void;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerUser: (payload: RegisterPayload) => Promise<{
    requiresVerification: boolean;
    email: string;
    message?: string;
    devOtp?: string;
  }>;
  verifyEmailOtp: (email: string, otp: string) => Promise<void>;
  resendEmailOtp: (email: string) => Promise<{ message?: string; devOtp?: string }>;
  requestOtp: (phone: string) => Promise<{ devOtp?: string }>;
  verifyOtp: (phone: string, otp: string) => Promise<void>;
  loginWithToken: (token: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<AuthUser>) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "kranemann_auth_v1";

const DEFAULT_USER: AuthUser = {
  name: "John Doe",
  email: "john.doe@company.com",
  company: "AWC Industrial",
  phone: "+1 (555) 234-5678",
  taxId: "",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function extractApiError(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const obj = data as { message?: string; errors?: Record<string, string[]> };
  if (obj.errors) {
    const firstKey = Object.keys(obj.errors)[0];
    if (firstKey && obj.errors[firstKey]?.[0]) {
      return obj.errors[firstKey][0];
    }
  }
  return obj.message || fallback;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthUser | { user: AuthUser; token?: string };
        if ("user" in parsed && parsed.user) {
          setUser(parsed.user);
          if (parsed.token) {
            setToken(parsed.token);
          }
        } else if ("email" in parsed) {
          setUser(parsed as AuthUser);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || !token) return;

    fetch(`${API_BASE}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    })
      .then((res) => {
        if (res.status === 401) {
          setUser(null);
          setToken(null);
          return null;
        }
        return res.ok ? res.json() : null;
      })
      .then((payload) => {
        if (payload?.user) {
          setUser(payload.user as AuthUser);
        }
      })
      .catch(() => {
        // keep cached session if backend is temporarily unreachable
      });
  }, [hydrated, token]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user, token, hydrated]);

  const login = (overrides?: Partial<AuthUser>) => {
    setUser({ ...DEFAULT_USER, ...overrides });
  };

  const loginWithEmail = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      if (data?.requires_verification && data?.email) {
        throw new VerificationRequiredError(
          data.message || "Please verify your email address.",
          data.email as string,
          data.dev_otp as string | undefined
        );
      }
      throw new Error(extractApiError(data, "Invalid email or password."));
    }
    setUser(data.user as AuthUser);
    setToken(data.token as string);
  };

  const registerUser = async (payload: RegisterPayload) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(extractApiError(data, "Unable to create account."));
    }
    if (data?.user && data?.token) {
      setUser(data.user as AuthUser);
      setToken(data.token as string);
      return {
        requiresVerification: false,
        email: payload.email,
      };
    }
    return {
      requiresVerification: Boolean(data?.requires_verification ?? true),
      email: (data?.email as string) || payload.email,
      message: data?.message as string | undefined,
      devOtp: data?.dev_otp as string | undefined,
    };
  };

  const verifyEmailOtp = async (email: string, otp: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/register/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, otp }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(extractApiError(data, "Invalid or expired verification OTP."));
    }
    setUser(data.user as AuthUser);
    setToken(data.token as string);
  };

  const resendEmailOtp = async (email: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/register/resend-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(extractApiError(data, "Failed to resend verification OTP."));
    }
    return {
      message: data?.message as string | undefined,
      devOtp: data?.dev_otp as string | undefined,
    };
  };

  const requestOtp = async (phone: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/otp/request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(extractApiError(data, "Failed to send OTP."));
    }
    return { devOtp: data?.dev_otp as string | undefined };
  };

  const verifyOtp = async (phone: string, otp: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/otp/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ phone, otp }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(extractApiError(data, "Invalid or expired OTP."));
    }
    setUser(data.user as AuthUser);
    setToken(data.token as string);
  };

  const loginWithToken = async (newToken: string) => {
    const res = await fetch(`${API_BASE}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${newToken}`, Accept: "application/json" },
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.user) {
      throw new Error(extractApiError(data, "Unable to sign in with Google."));
    }
    setUser(data.user as AuthUser);
    setToken(newToken);
  };

  const logout = () => {
    const currentToken = token;
    setUser(null);
    setToken(null);
    if (currentToken) {
      fetch(`${API_BASE}/api/v1/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${currentToken}`, Accept: "application/json" },
      }).catch(() => { });
    }
  };

  const updateProfile = (updates: Partial<AuthUser>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
    if (token) {
      fetch(`${API_BASE}/api/v1/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: updates.name,
          company: updates.company,
          phone: updates.phone,
          tax_id: updates.taxId,
          address: updates.address,
          address_line2: updates.addressLine2,
          city: updates.city,
          state: updates.state,
          postal_code: updates.postalCode,
          country: updates.country,
        }),
      }).catch(() => { });
    }
  };

  const initials = user ? getInitials(user.name) : "";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        initials,
        loginModalOpen,
        openLoginModal,
        closeLoginModal,
        login,
        loginWithEmail,
        registerUser,
        verifyEmailOtp,
        resendEmailOtp,
        requestOtp,
        verifyOtp,
        loginWithToken,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return ctx;
}
