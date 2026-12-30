import { Product } from "@/types/catalogue";
import { formatUsdPrice } from "@/lib/api";

export type ProductCatalogMeta = {
  brand: string;
  fullName: string;
  price: string;
};

export const productCatalogMeta: Record<number, ProductCatalogMeta> = {
  1: {
    brand: "AWC Industrial",
    fullName:
      "Heavy Duty Compact Electric Chain Hoist with Overload Protection & Motorized Trolley",
    price: "$1,250",
  },
  2: {
    brand: "Demag Engineered",
    fullName:
      "High-Cycle Industrial Variable Speed Heavy Duty Electric Hoist for Extreme Production Duty",
    price: "$3,200",
  },
  3: {
    brand: "Yale Lift Systems",
    fullName:
      "Precision Machined Manual Hand Chain Block Hoist with Corrosion-Resistant Load Chain",
    price: "$240",
  },
  4: {
    brand: "CM Industrial",
    fullName:
      "Ultra Low Headroom Geared Mechanical Manual Chain Hoist for Confined Workspaces",
    price: "$490",
  },
  5: {
    brand: "STAHL CraneSystems",
    fullName:
      "High Capacity Industrial Wire Rope Hoist with Rope Guide & Dual Disc Braking System",
    price: "$5,800",
  },
  6: {
    brand: "Street Crane",
    fullName:
      "Double Girder Top Running Motorized Wire Rope Trolley Hoist for Overhead Bridge Cranes",
    price: "$7,900",
  },
  7: {
    brand: "AWC Heavy Cranes",
    fullName:
      "Custom Overhead Bridge Crane Complete System with Bridge Beam, Hoist & Electrification",
    price: "$24,500",
  },
  8: {
    brand: "Konecranes Standard",
    fullName:
      "Freestanding Outdoor Portal Gantry Crane System with Rail Clamp Safety Kit & Pendant",
    price: "$18,900",
  },
  9: {
    brand: "Schneider Telemecanique",
    fullName:
      "Industrial Crane Drive VFD Motor Control Inverter Unit with Thermal Overload Protection",
    price: "$980",
  },
  10: {
    brand: "Pewag Rigging Systems",
    fullName:
      "Certified Heavy Duty Modular Spreader Lifting Beam with Safety Swivel Hooks & Slings",
    price: "$3,400",
  },
};

export function getProductMeta(product: Product): ProductCatalogMeta {
  if (product.fullName || product.price || product.brandName) {
    return {
      brand: product.brandName || "",
      fullName: product.fullName || product.name,
      price: formatUsdPrice(product.price),
    };
  }

  return (
    productCatalogMeta[product.id] ?? {
      brand: "AWC Industrial",
      fullName: `${product.name} ${product.description}`,
      price: "$2,150",
    }
  );
}
