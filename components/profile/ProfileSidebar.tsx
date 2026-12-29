import { LogOut, MapPin, Package, User } from "lucide-react";

export type ProfileTab = "profile" | "orders" | "addresses" | "tax";

type ProfileSidebarProps = {
  name: string;
  initials: string;
  activeTab: ProfileTab;
  onSelectTab: (tab: ProfileTab) => void;
  onLogout: () => void;
};

const navItems: { key: ProfileTab; label: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "My Profile", icon: <User className="h-4 w-4" /> },
  { key: "addresses", label: "Saved Address", icon: <MapPin className="h-4 w-4" /> },
  { key: "orders", label: "All Orders", icon: <Package className="h-4 w-4" /> },
];

export default function ProfileSidebar({
  name,
  initials,
  activeTab,
  onSelectTab,
  onLogout,
}: ProfileSidebarProps) {
  return (
    <aside className="rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <div className="flex items-center gap-3 border-b border-[#E5E1D8] pb-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E46A2A] text-sm font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-xs text-[#747773]">Hello,</p>
          <p className="truncate font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
            {name}
          </p>
        </div>
      </div>

      <nav className="mt-3 space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectTab(item.key)}
              className={`flex w-full items-center gap-2.5 rounded-sm px-3 py-2.5 text-left text-xs font-medium transition-colors ${isActive
                  ? "bg-[#F4F2ED] font-semibold text-[#E46A2A]"
                  : "text-[#25282A] hover:bg-[#F4F2ED]/60"
                }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2.5 text-left text-xs font-medium text-[#747773] transition-colors hover:bg-[#F4F2ED]/60 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}
