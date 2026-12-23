"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Search, SlidersHorizontal, X } from "lucide-react";

export type FilterOption = {
  value: string;
  count: number;
};

export type SelectedFilters = {
  availability: string[];
  brand: string[];
  capacity: string[];
  application: string[];
  lift: string[];
};

type ProductFilterSidebarProps = {
  availabilityOptions: FilterOption[];
  brandOptions?: FilterOption[];
  capacityOptions: FilterOption[];
  applicationOptions: FilterOption[];
  liftOptions: FilterOption[];
  selected: SelectedFilters;
  onToggleFilter: (group: keyof SelectedFilters, value: string) => void;
  onClearAll: () => void;
};

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#E5E1D8] py-4 first:pt-0 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left cursor-pointer"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
          {title}
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-[#E46A2A]" />
        ) : (
          <ChevronDown className="h-4 w-4 text-[#747773]" />
        )}
      </button>

      {isOpen && <div className="mt-3">{children}</div>}
    </div>
  );
}

export default function ProductFilterSidebar({
  availabilityOptions,
  brandOptions = [],
  capacityOptions,
  applicationOptions,
  liftOptions,
  selected,
  onToggleFilter,
  onClearAll,
}: ProductFilterSidebarProps) {
  const [capacitySearch, setCapacitySearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCount =
    selected.availability.length +
    selected.brand.length +
    selected.capacity.length +
    selected.application.length +
    selected.lift.length;

  const filteredCapacities = capacityOptions.filter((opt) =>
    opt.value.toLowerCase().includes(capacitySearch.toLowerCase())
  );

  const renderCheckboxList = (
    group: keyof SelectedFilters,
    options: FilterOption[],
    scrollable = false
  ) => (
    <div
      className={`space-y-2 ${scrollable ? "custom-scrollbar max-h-48 overflow-y-auto pr-1.5" : ""
        }`}
    >
      {options.length === 0 ? (
        <p className="text-xs text-[#747773]">No options available</p>
      ) : (
        options.map((opt) => {
          const isChecked = selected[group].includes(opt.value);
          return (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center justify-between gap-2 text-sm text-[#25282A] transition-colors hover:text-[#E46A2A]"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleFilter(group, opt.value)}
                  className="h-4 w-4 rounded-xs border-gray-400 accent-[#E46A2A]"
                />
                <span className={isChecked ? "font-medium text-[#25282A]" : ""}>
                  {opt.value}
                </span>
              </span>
              <span className="text-xs text-[#747773]">({opt.count})</span>
            </label>
          );
        })
      )}
    </div>
  );

  const sidebarContent = (
    <div className="rounded-md bg-white p-5">
      <div className="mb-4 flex items-center justify-between border-b border-[#E5E1D8] pb-3">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
          Filters
          {activeCount > 0 && (
            <span className="ml-2 inline-flex items-center rounded-full bg-[#E46A2A]/10 px-2 py-0.5 text-xs font-medium text-[#E46A2A]">
              {activeCount}
            </span>
          )}
        </h2>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-medium text-[#E46A2A] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Availability" defaultOpen>
        {renderCheckboxList("availability", availabilityOptions)}
      </FilterSection>

      {brandOptions.length > 0 && (
        <FilterSection title="Brand" defaultOpen>
          {renderCheckboxList("brand", brandOptions, true)}
        </FilterSection>
      )}

      <FilterSection title="Capacity" defaultOpen>
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#747773]" />
          <input
            type="text"
            value={capacitySearch}
            onChange={(e) => setCapacitySearch(e.target.value)}
            placeholder="Search options"
            className="w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/50 py-1.5 pl-8 pr-3 text-xs text-[#25282A] placeholder:text-[#747773] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
          />
        </div>
        {renderCheckboxList("capacity", filteredCapacities, true)}
      </FilterSection>

      <FilterSection title="Application" defaultOpen>
        {renderCheckboxList("application", applicationOptions)}
      </FilterSection>

      <FilterSection title="Lift" defaultOpen={false}>
        {renderCheckboxList("lift", liftOptions)}
      </FilterSection>
    </div>
  );

  return (
    <aside className="custom-scrollbar w-full lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto lg:pr-1">
      {/* Mobile Filter Toggle */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-md border border-[#E5E1D8] bg-white px-4 py-3 text-sm font-medium text-[#25282A]"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#E46A2A]" />
            <span>Filters</span>
            {activeCount > 0 && (
              <span className="rounded-full bg-[#E46A2A] px-2 py-0.5 text-xs text-white">
                {activeCount}
              </span>
            )}
          </span>
          {mobileOpen ? (
            <X className="h-4 w-4 text-[#747773]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#747773]" />
          )}
        </button>

        {mobileOpen && <div className="mt-3">{sidebarContent}</div>}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">{sidebarContent}</div>
    </aside>
  );
}
