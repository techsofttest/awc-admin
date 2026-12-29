import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("home", {
    title: "AWC | Engineered Lifting Systems, Cranes & Hoists",
    description:
      "AWC provides overhead cranes, electric hoists, end trucks, automation controls, inspections, and lifecycle support for demanding industrial applications.",
    path: "/",
  });
}

export default function HomePage() {
  return <HomeClient />;
}
