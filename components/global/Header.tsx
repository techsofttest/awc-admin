"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { API_BASE } from "@/lib/api";
import { useCartContext } from "@/context/CartContext";
import { useAuthContext } from "@/context/AuthContext";

interface HeaderCategory {
  id: number;
  name: string;
  slug: string;
}

type HeaderProps = {
  onOpenSearch: () => void;
};

export default function Header({ onOpenSearch }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState<HeaderCategory[]>([]);
  const { totalCount } = useCartContext();
  const { user, initials, openLoginModal, logout } = useAuthContext();

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data || !Array.isArray(payload.data)) return;
        setCategories(payload.data as HeaderCategory[]);
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasMoved = useRef(false);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 4) {
      hasMoved.current = true;
    }
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const handleCategoryClick = (slug: string) => {
    if (hasMoved.current) {
      return;
    }
    setMobileMenuOpen(false);
    router.push(`/products/${slug}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#f8f9fa] text-[#25282A] border-b border-gray-200/80 shadow-xs">
      {/* Top Main Navigation Bar */}
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 lg:px-10">
        <a href="/" className="shrink-0">
          <img
            src="/logo/AWC-logo.png"
            alt="AWC"
            className="h-16 py-4 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          <a
            href="/products"
            className="text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
          >
            Products
          </a>
          <Link
            href="/services"
            className="text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
          >
            Services
          </Link>
          <Link
            href="/industries"
            className="text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
          >
            Industries
          </Link>
          <Link
            href="/safety-standards"
            className="text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
          >
            Safety Standards
          </Link>
          <Link
            href="/news"
            className="text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
          >
            News &amp; Updates
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onOpenSearch}
            className="flex w-52 items-center justify-between rounded-sm border border-gray-300 bg-white px-4 py-2.5 text-xs font-medium text-gray-600 transition-colors hover:border-[#E46A2A] hover:text-[#25282A]"
            aria-label="Search"
          >
            <span className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-gray-500" />
              <span>Search equipment...</span>
            </span>
          </button>

          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-gray-300 bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E46A2A] text-[10px] font-semibold text-white">
              {totalCount}
            </span>
          </Link>

          {/* Profile / Login Hover Dropdown */}
          <div className="group relative">
            {user ? (
              <Link
                href="/profile"
                className="flex h-10 items-center gap-2 rounded-sm border border-gray-300 bg-white px-3 text-xs font-medium text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
                aria-label="User Account"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E46A2A] text-[10px] font-bold text-white">
                  {initials}
                </span>
                <span className="max-w-[90px] truncate">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                aria-disabled="true"
                className="flex h-10 cursor-default items-center gap-2 rounded-sm border border-gray-300 bg-white px-3 text-xs font-medium text-[#25282A]"
                aria-label="User Account"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>
            )}

            {/* Dropdown Menu */}
            <div className="pointer-events-none invisible absolute right-0 top-full z-50 w-56 pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
              <div className="rounded-sm border border-[#E5E1D8] bg-white py-2 shadow-lg">
                {user ? (
                  <>
                    <div className="flex items-center gap-2.5 border-b border-[#E5E1D8] px-4 py-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E46A2A] text-xs font-bold text-white">
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#747773]">Hello,</p>
                        <p className="truncate text-xs font-semibold text-[#25282A]">
                          {user.name}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/profile"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-[#25282A] transition-colors hover:bg-[#F4F2ED] hover:text-[#E46A2A]"
                    >
                      <User className="h-4 w-4 text-[#747773]" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      href="/profile?tab=orders"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-[#25282A] transition-colors hover:bg-[#F4F2ED] hover:text-[#E46A2A]"
                    >
                      <Package className="h-4 w-4 text-[#747773]" />
                      <span>Orders</span>
                    </Link>

                    <button
                      type="button"
                      onClick={logout}
                      className="flex w-full items-center gap-2.5 border-t border-[#E5E1D8] px-4 py-2.5 text-left text-xs font-medium text-[#25282A] transition-colors hover:bg-[#F4F2ED] hover:text-red-600"
                    >
                      <LogOut className="h-4 w-4 text-[#747773]" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <div className="p-3">
                    <button
                      type="button"
                      onClick={openLoginModal}
                      className="flex w-full items-center justify-center rounded-sm bg-[#E46A2A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C95720]"
                    >
                      Login
                    </button>
                    {/* <Link
                      href="/profile"
                      className="mt-2 block text-center text-[11px] font-medium text-[#747773] hover:text-[#E46A2A]"
                    >
                      Go to Profile
                    </Link> */}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-11 w-11 items-center justify-center text-[#25282A] lg:hidden"
          aria-label="Open navigation"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Categories Horizontal Draggable Scroll Strip without Icons */}
      <div className="bg-[#eeeff1] border-b border-gray-100">
        <div className="mx-auto flex max-w-[1600px] items-center gap-1.5 px-4 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={() =>
              scrollRef.current?.scrollBy({ left: -260, behavior: "smooth" })
            }
            aria-label="Scroll categories left"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/80 text-gray-600 shadow-xs transition-colors hover:bg-white hover:text-[#E46A2A]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUpOrLeave}
            onMouseLeave={onMouseUpOrLeave}
            className="flex flex-1 cursor-grab select-none items-center gap-2 overflow-x-auto py-2.5 active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((cat) => {
              const isSelected = pathname === `/products/${cat.slug}`;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={`inline-flex shrink-0 items-center px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors rounded-md ${isSelected
                    ? "bg-[#E46A2A] text-white shadow-xs"
                    : "text-gray-700 hover:bg-white/80 hover:text-black"
                    }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              scrollRef.current?.scrollBy({ left: 260, behavior: "smooth" })
            }
            aria-label="Scroll categories right"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/80 text-gray-600 shadow-xs transition-colors hover:bg-white hover:text-[#E46A2A]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
              <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-b border-gray-200 bg-[#f8f9fa] px-6 py-6 lg:hidden">
                <nav className="flex flex-col divide-y divide-gray-200/70">
                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
                  >
                    Products
                  </Link>
                    <Link
                      href="/services"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-3 text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
                    >
                      Services
                    </Link>
                      <Link
                        href="/industries"
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-3 text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
                      >
                        Industries
                      </Link>
                        <Link
                          href="/safety-standards"
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-3 text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
                        >
                          Safety Standards
                        </Link>
                          <Link
                            href="/news"
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-3 text-sm font-medium text-[#25282A] transition-colors hover:text-[#E46A2A]"
                          >
                            News &amp; Updates
                          </Link>
                        </nav>

                          {/* Mobile Category Quick Links */}
                          {categories.length > 0 && (
                            <div className="mt-5 border-t border-gray-200 pt-5">
                              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#E46A2A]">
                                Equipment Categories
                              </p>
                              <div className="grid grid-cols-2 gap-2">
                                {categories.map((cat) => (
                                  <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => handleCategoryClick(cat.slug)}
                                    className="rounded-md border border-gray-200 bg-white px-3 py-2 text-left text-xs font-medium text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
                                  >
                                    <span className="line-clamp-1">{cat.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Mobile Account Menu */}
                          <div className="mt-5 border-t border-gray-200 pt-4">
                            {user ? (
                                <div className="flex flex-col divide-y divide-gray-200/70">
                                  <Link
                                    href="/profile"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2.5 py-3 text-sm font-medium text-[#25282A] hover:text-[#E46A2A]"
                                  >
                                    <User className="h-4 w-4 text-gray-500" />
                                    <span>My Profile</span>
                                  </Link>

                                  <Link
                                    href="/profile?tab=orders"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2.5 py-3 text-sm font-medium text-[#25282A] hover:text-[#E46A2A]"
                                  >
                                    <Package className="h-4 w-4 text-gray-500" />
                                    <span>Orders</span>
                                  </Link>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                      logout();
                                    }}
                                    className="flex w-full items-center gap-2.5 py-3 text-left text-sm font-medium text-red-600 hover:text-red-700"
                                  >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                  </button>
                                </div>
                                ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    openLoginModal();
                                  }}
                                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#25282A] bg-white px-5 py-2.5 text-sm font-semibold text-[#25282A] transition-colors hover:bg-[#25282A] hover:text-white"
                                >
                                  <User className="h-4 w-4" />
                                  <span>Login / Register</span>
                                </button>
            )}
                              </div>

                            <a
                              href="#contact"
                              onClick={() => setMobileMenuOpen(false)}
                              className="mt-5 block rounded-sm bg-[#E46A2A] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#C95720]"
                            >
                              Talk to an expert
                            </a>
                          </div>
      )}
                        </header>
                        );
}
