"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";
import ProfileSignInPrompt from "@/components/profile/ProfileSignInPrompt";
import ProfileSidebar, {
  ProfileTab,
} from "@/components/profile/ProfileSidebar";
import ProfileDetailsTab from "@/components/profile/ProfileDetailsTab";
import ProfileOrdersTab from "@/components/profile/ProfileOrdersTab";
import ProfileAddressesTab from "@/components/profile/ProfileAddressesTab";

export default function ProfileView() {
  const { user, initials, openLoginModal, logout, updateProfile } =
    useAuthContext();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "orders" || tab === "addresses" || tab === "tax") {
      setActiveTab(tab);
    } else {
      setActiveTab("profile");
    }
  }, [searchParams]);

  if (!user) {
    return <ProfileSignInPrompt onOpenLogin={openLoginModal} />;
  }

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-14 lg:px-10">
      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
        <ProfileSidebar
          name={user.name}
          initials={initials}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onLogout={logout}
        />

        <div className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
          {activeTab === "profile" && (
            <ProfileDetailsTab user={user} onUpdate={updateProfile} />
          )}

          {activeTab === "orders" && <ProfileOrdersTab />}

          {activeTab === "addresses" && (
            <ProfileAddressesTab user={user} onUpdate={updateProfile} />
          )}

          {activeTab === "tax" && (
            <div>
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
                Tax Information
              </h1>
              <div className="mt-4 max-w-md">
                <label className="block text-xs font-medium text-[#747773]">
                  Tax ID / VAT / GST Number
                </label>
                <input
                  type="text"
                  value={user.taxId ?? ""}
                  onChange={(e) => updateProfile({ taxId: e.target.value })}
                  placeholder="Enter your business tax ID"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
