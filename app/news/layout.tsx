import type { Metadata } from "next";
import { fetchPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return fetchPageMetadata("news", {
    title: "News, Technical Updates & Case Studies | AWC",
    description:
      "Read the latest engineering updates, product launches, safety insights, and company news from AWC.",
    path: "/news",
  });
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

