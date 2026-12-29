import { CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/types/catalogue";

type ServiceOverviewSectionProps = {
  service: ServiceItem;
  imageSrc?: string | null;
  overviewDetails?: string | null;
  whatsIncluded?: string[];
};

export default function ServiceOverviewSection({
  service,
  imageSrc = null,
  overviewDetails = null,
  whatsIncluded = [],
}: ServiceOverviewSectionProps) {
  const hasOverview = Boolean(service.description || overviewDetails);

  return (
    <div className="min-w-0 space-y-5">
          {imageSrc && (
            <div className="overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE8E2]">
                <img
                  src={imageSrc}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
      )}

        {hasOverview && (
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
              Overview
            </h2>
            {service.description && (
              <p className="mt-3 text-sm leading-7 text-[#25282A]">
                {service.description}
              </p>
            )}
            {overviewDetails && (
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#747773]">
                {overviewDetails}
              </p>
            )}
          </div>
        )}

        {whatsIncluded.length > 0 && (
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
              What&apos;s Included
            </h2>
            <ul className="mt-4 grid gap-3 text-sm text-[#25282A] sm:grid-cols-2">
              {whatsIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      );
}
