// Domain types shared by the data layer, the store, and the views.

export type Category = "cameras" | "sensors" | "accessories" | "plan";

/** A color option of a product. Variant-less products use one implicit variant. */
export interface Variant {
  id: string;
  label: string;
  /** Hex color (e.g. "#2b2f36") or a thumbnail path. */
  swatch: string;
  /** Overrides the product price/compare-at when present. */
  priceCents?: number;
  compareAtCents?: number;
}

export interface Product {
  id: string;
  category: Category;
  stepId: string;
  title: string;
  description?: string;
  badge?: string;
  learnMoreUrl?: string;
  image?: string;
  priceCents: number;
  compareAtCents?: number;
  /** e.g. "/mo" for a subscription plan. Suffix items are excluded from the one-time total. */
  priceSuffix?: string;
  /** false = shown in the review with no add-control (e.g. the required hub). */
  selectable: boolean;
  required?: boolean;
  variants?: Variant[];
}

export interface Step {
  id: string;
  index: number;
  title: string;
  icon: string;
  productIds: string[];
}

export interface SeedEntry {
  activeVariantId: string;
  quantities: Record<string, number>;
}

export interface Catalog {
  currency: string;
  shippingCents?: number;
  steps: Step[];
  products: Product[];
  seed: Record<string, SeedEntry>;
}

// ---- Runtime configuration: the single source of truth ----

export interface ProductConfig {
  /** Which variant the product card's stepper is currently bound to. */
  activeVariantId: string;
  /** Independent quantity per variant id. */
  quantities: Record<string, number>;
}

export interface Configuration {
  entries: Record<string, ProductConfig>;
}

/** A single derived line in the review panel (one per variant with qty > 0). */
export interface ReviewLine {
  productId: string;
  variantId: string;
  category: Category;
  name: string;
  variantLabel?: string;
  image?: string;
  quantity: number;
  unitPriceCents: number;
  compareAtCents: number;
  priceSuffix?: string;
  selectable: boolean;
  required?: boolean;
}

export const DEFAULT_VARIANT_ID = "default";

export const CATEGORY_ORDER: Category[] = ["cameras", "sensors", "accessories", "plan"];

export const CATEGORY_LABELS: Record<Category, string> = {
  cameras: "Cameras",
  sensors: "Sensors",
  accessories: "Accessories",
  plan: "Plan",
};
