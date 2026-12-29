"use client";

import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import { API_BASE } from "@/lib/api";

interface ContactSettings {
  contact_email?: string;
  contact_phone?: string;
  office_hours?: string;
  hotline_note?: string;
  office_address?: string;
}

export default function ContactDetailsSidebar() {
  const [settings, setSettings] = useState<ContactSettings>({});

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/settings`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.flat) return;
        setSettings(payload.flat as ContactSettings);
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="min-w-0 space-y-5 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
        Contact Details
      </h2>

      <div className="space-y-4 border-b border-[#E5E1D8] pb-5 text-sm">
            {settings.contact_email && (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                    Email
                  </p>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="mt-0.5 block font-medium text-[#25282A] hover:text-[#E46A2A] hover:underline"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>
        )}

              {settings.contact_phone && (
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                      Direct Engineering Line
                    </p>
                    <a
                      href={`tel:${settings.contact_phone}`}
                      className="mt-0.5 block font-medium text-[#25282A] hover:text-[#E46A2A] hover:underline"
                    >
                      {settings.contact_phone}
                    </a>
                  </div>
                </div>
        )}

                {(settings.office_hours || settings.hotline_note) && (
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                        Office Hours
                      </p>
                      {settings.office_hours && (
                        <p className="mt-0.5 font-medium text-[#25282A]">
                          {settings.office_hours}
                        </p>
                      )}
                      {settings.hotline_note && (
                        <p className="text-xs text-[#747773]">
                          {settings.hotline_note}
                        </p>
                      )}
                    </div>
                  </div>
        )}

              {settings.office_address && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                      Office Address
                    </p>
                    <p className="mt-0.5 font-medium text-[#25282A]">
                      {settings.office_address}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 text-xs text-[#747773]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
                <span>EN / ISO 9001 certified equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
                <span>24/7 field service &amp; commissioning</span>
              </div>
            </div>
          </aside>
          );
}
