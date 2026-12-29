"use client";

import { useEffect, useState } from "react";
import { Check, MapPin } from "lucide-react";
import { AuthUser } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

type ProfileAddressesTabProps = {
  user: AuthUser;
  onUpdate: (updates: Partial<AuthUser>) => void;
};

export default function ProfileAddressesTab({
  user,
  onUpdate,
}: ProfileAddressesTabProps) {
  const [address, setAddress] = useState(user.address ?? "");
  const [addressLine2, setAddressLine2] = useState(user.addressLine2 ?? "");
  const [city, setCity] = useState(user.city ?? "");
  const [state, setState] = useState(user.state ?? "");
  const [postalCode, setPostalCode] = useState(user.postalCode ?? "");
  const [country, setCountry] = useState(user.country ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setAddress(user.address ?? "");
    setAddressLine2(user.addressLine2 ?? "");
    setCity(user.city ?? "");
    setState(user.state ?? "");
    setPostalCode(user.postalCode ?? "");
    setCountry(user.country ?? "");
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      address: address.trim(),
      addressLine2: addressLine2.trim(),
      city: city.trim(),
      state: state.trim(),
      postalCode: postalCode.trim(),
      country: country.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
            Saved Facility Address
          </h1>
          <p className="mt-1 text-sm text-[#747773]">
            This address is automatically filled in during checkout.
          </p>
        </div>
        {user.address && (
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#F4F2ED] px-2.5 py-1 text-xs font-medium text-[#25282A]">
            <MapPin className="h-3.5 w-3.5 text-[#E46A2A]" />
            Default on file
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Street Address *
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street address, industrial park, or facility gate"
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Address Line 2 (Optional)
          </label>
          <input
            type="text"
            value={addressLine2}
            onChange={(e) => setAddressLine2(e.target.value)}
            placeholder="Building, bay, or receiving dock"
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            City *
          </label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            State / Province
          </label>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Postal Code *
          </label>
          <input
            type="text"
            required
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Country *
          </label>
          <input
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" color="orange" size="md">
            Save Address
          </Button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <Check className="h-4 w-4" />
              Address saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

