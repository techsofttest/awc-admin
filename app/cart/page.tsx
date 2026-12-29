import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CartView from "@/components/cart/CartView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("cart", {
    title: "Your Cart | AWC",
    description: "Review selected lifting equipment and parts in your AWC shopping cart.",
    path: "/cart",
    robots: "noindex, follow",
  });
}

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shopping Cart" },
        ]}
      />

      <CartView />
    </main>
  );
}
