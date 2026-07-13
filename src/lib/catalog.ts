import rawCatalog from "@/data/catalog.json";
import {
  Catalog,
  Configuration,
  DEFAULT_VARIANT_ID,
  Product,
  Step,
} from "@/types/catalog";

export const catalog = rawCatalog as unknown as Catalog;

export const productById: Record<string, Product> = Object.fromEntries(
  catalog.products.map((p) => [p.id, p])
);

export const stepById: Record<string, Step> = Object.fromEntries(
  catalog.steps.map((s) => [s.id, s])
);

/** Variant ids for a product; a variant-less product exposes one implicit "default". */
export function getVariantIds(product: Product): string[] {
  if (product.variants && product.variants.length > 0) {
    return product.variants.map((v) => v.id);
  }
  return [DEFAULT_VARIANT_ID];
}

export function getVariantLabel(product: Product, variantId: string): string | undefined {
  return product.variants?.find((v) => v.id === variantId)?.label;
}

export function getUnitPriceCents(product: Product, variantId: string): number {
  const variant = product.variants?.find((v) => v.id === variantId);
  return variant?.priceCents ?? product.priceCents;
}

export function getCompareAtCents(product: Product, variantId: string): number {
  const variant = product.variants?.find((v) => v.id === variantId);
  return (
    variant?.compareAtCents ??
    product.compareAtCents ??
    getUnitPriceCents(product, variantId)
  );
}

/** Build the seeded default configuration so first load matches the design. */
export function buildSeedConfig(): Configuration {
  const entries: Configuration["entries"] = {};
  for (const product of catalog.products) {
    const variantIds = getVariantIds(product);
    const seed = catalog.seed[product.id];
    const quantities: Record<string, number> = {};
    for (const vid of variantIds) quantities[vid] = 0;
    if (seed) {
      for (const [vid, qty] of Object.entries(seed.quantities)) {
        if (vid in quantities) quantities[vid] = Math.max(0, Math.trunc(qty));
      }
    }
    const activeVariantId =
      seed?.activeVariantId && variantIds.includes(seed.activeVariantId)
        ? seed.activeVariantId
        : variantIds[0];
    entries[product.id] = { activeVariantId, quantities };
  }
  return { entries };
}

/** Reject a stored configuration that no longer fits the catalog (corrupt/stale). */
export function isValidConfig(value: unknown): value is Configuration {
  if (!value || typeof value !== "object") return false;
  const entries = (value as Configuration).entries;
  if (!entries || typeof entries !== "object") return false;

  for (const [productId, entry] of Object.entries(entries)) {
    const product = productById[productId];
    if (!product) return false;
    if (!entry || typeof entry !== "object") return false;

    const variantIds = getVariantIds(product);
    if (!variantIds.includes(entry.activeVariantId)) return false;
    if (!entry.quantities || typeof entry.quantities !== "object") return false;

    for (const [vid, qty] of Object.entries(entry.quantities)) {
      if (!variantIds.includes(vid)) return false;
      if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 0) return false;
    }
  }
  return true;
}
