import type { Metadata } from "next";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("services", {
    title: "Crane Inspections, Maintenance & Modernization Services | AWC",
    description:
      "Certified crane inspections, load testing, preventive maintenance, VFD modernization, and 24/7 emergency breakdown support.",
    path: "/services",
  });
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

