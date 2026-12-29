import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProfileView from "@/components/profile/ProfileView";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("profile", {
    title: "My Account & Orders | AWC",
    description: "Manage your AWC account profile and view order history.",
    path: "/profile",
    robots: "noindex, nofollow",
  });
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "My Profile" },
        ]}
      />

      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ProfileView />
      </Suspense>
    </main>
  );
}
