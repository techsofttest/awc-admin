import { ArrowLeft } from "lucide-react";
import { ServiceItem } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import ServiceOverviewSection from "@/components/services/detail/ServiceOverviewSection";
import ServiceScheduleSidebar from "@/components/services/detail/ServiceScheduleSidebar";

type ServiceDetailViewProps = {
  service: ServiceItem;
  imageSrc?: string | null;
  overviewDetails?: string | null;
  whatsIncluded?: string[];
};

  export default function ServiceDetailView({
    service,
    imageSrc = null,
    overviewDetails = null,
    whatsIncluded = [],
  }: ServiceDetailViewProps) {
    return (
      <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-16 lg:px-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
            {service.title}
          </h1>

          <Button
            href="/services"
            variant="secondary"
            color="dark"
            size="sm"
            icon={<ArrowLeft className="h-3.5 w-3.5" />}
            iconPosition="left"
          >
            All Services
          </Button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <ServiceOverviewSection
            service={service}
            imageSrc={imageSrc}
            overviewDetails={overviewDetails}
            whatsIncluded={whatsIncluded}
          />
          <ServiceScheduleSidebar serviceTitle={service.title} />
        </div>
      </section>
    );
  }
