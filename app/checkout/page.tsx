import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CheckoutView from "@/components/checkout/CheckoutView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("checkout", {
    title: "Checkout | AWC",
    description: "Complete your AWC equipment order and freight delivery details.",
    path: "/checkout",
    robots: "noindex, nofollow",
  });
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <CheckoutView />
    </main>
  );
}
