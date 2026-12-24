"use client";

import { ReactNode, Suspense } from "react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import SearchModal from "@/components/global/SearchModal";
import CartDrawer from "@/components/cart/CartDrawer";
import LoginModal from "@/components/auth/LoginModal";
import { SearchProvider, useSearchContext } from "@/context/SearchContext";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

function ShellContent({ children }: { children: ReactNode }) {
  const {
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    categories,
    setActiveCategory,
  } = useSearchContext();

  return (
    <>
      <Suspense fallback={<div className="h-28 w-full border-b border-gray-200/80 bg-[#f8f9fa]" />}>
        <Header onOpenSearch={() => setSearchOpen(true)} />
      </Suspense>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {children}

      <Footer />
      <CartDrawer />
    </>
  );
}

export default function LayoutShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <SearchProvider>
        <CartProvider>
          <ShellContent>{children}</ShellContent>
          <CartDrawer />
          <LoginModal />
        </CartProvider>
      </SearchProvider>
    </AuthProvider>
  );
}

