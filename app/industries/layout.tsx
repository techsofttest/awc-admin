import type { Metadata } from "next";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("industries", {
    title: "Industries Served | Heavy Manufacturing, Steel, Logistics & More | AWC",
    description:
      "Explore engineered crane and hoist solutions tailored for steel, automotive, energy, ports, warehousing, and heavy manufacturing.",
    path: "/industries",
  });
}

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

