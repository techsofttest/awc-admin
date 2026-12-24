import { LucideIcon } from "lucide-react";
import {
  Zap,
  Cog,
  Cable,
  Wrench,
  Link,
  Cpu,
  Sliders,
  Radio,
  Power,
  Warehouse,
  Anchor,
  Tag,
} from "lucide-react";

export type ProductCategory =
  | "All products"
  | "Electric chain hoists"
  | "Manual chain hoists"
  | "Wire rope hoists"
  | "Cranes";

export function toCategorySlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toProductSlug(product: Pick<Product, "name" | "code">): string {
  return `${toCategorySlug(product.name)}-${toCategorySlug(product.code)}`;
}

export function toServiceSlug(title: string): string {
  return toCategorySlug(title);
}

export type ProductAttributePair = {
  label: string;
  value: string;
};

export type ProductServiceDocItem = {
  title: string;
  file_path: string;
};

export type ProductServiceDocs = {
  summary?: string;
  cta_text?: string;
  cta_link?: string;
  documents?: ProductServiceDocItem[];
};

export type Product = {
  id: number;
  name: string;
  fullName?: string;
  slug?: string;
  category: ProductCategory;
  categoryName?: string;
  categorySlug?: string;
  brandName?: string;
  code: string;
  price?: string;
  image: string;
  imageUrl?: string;
  description: string;
  overview?: string;
  keyAttributes?: ProductAttributePair[];
  attributes?: ProductAttributePair[];
  serviceDocs?: ProductServiceDocs | null;
  capacity: string;
  lift: string;
  application: string;
  availability: "In stock" | "Out of stock" | "Made to order";
  featured?: boolean;
};

export type CategoryItem = {
  name: ProductCategory;
  count: number;
};

export type EquipmentCategory = {
  title: string;
  icon: LucideIcon;
  matchingCategory: ProductCategory;
};

export const allEquipmentCategories: EquipmentCategory[] = [
  {
    title: "Electric Chain Hoists",
    icon: Zap,
    matchingCategory: "Electric chain hoists",
  },
  {
    title: "Manual Chain Hoists",
    icon: Cog,
    matchingCategory: "Manual chain hoists",
  },
  {
    title: "Wire Rope Hoists",
    icon: Cable,
    matchingCategory: "Wire rope hoists",
  },
  {
    title: "Hoist/Trolley Parts",
    icon: Wrench,
    matchingCategory: "All products",
  },
  {
    title: "Trolleys/Beam Clamps",
    icon: Link,
    matchingCategory: "All products",
  },
  {
    title: "VFD-Motor Controls",
    icon: Cpu,
    matchingCategory: "All products",
  },
  {
    title: "Pendant/PB Stations",
    icon: Sliders,
    matchingCategory: "All products",
  },
  {
    title: "Radio Controls",
    icon: Radio,
    matchingCategory: "All products",
  },
  {
    title: "Electrification",
    icon: Power,
    matchingCategory: "All products",
  },
  {
    title: "Cranes",
    icon: Warehouse,
    matchingCategory: "Cranes",
  },
  {
    title: "Below The Hook",
    icon: Anchor,
    matchingCategory: "All products",
  },
  {
    title: "Clearance Items",
    icon: Tag,
    matchingCategory: "All products",
  },
];

export type ServiceItem = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type IndustryItem = {
  title: string;
  description: string;
  image: string;
};
