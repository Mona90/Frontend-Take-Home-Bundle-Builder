import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  Category,
  Configuration,
  ReviewLine,
} from "@/types/catalog";
import {
  catalog,
  getCompareAtCents,
  getUnitPriceCents,
  getVariantIds,
  getVariantLabel,
  stepById,
} from "@/lib/catalog";

/** Total units of a product across all its variants (drives the card's selected state). */
export function productTotalQty(config: Configuration, productId: string): number {
  const entry = config.entries[productId];
  if (!entry) return 0;
  return Object.values(entry.quantities).reduce((sum, q) => sum + q, 0);
}

/** Quantity of the product's currently active variant (the number the card stepper shows). */
export function activeVariantQty(config: Configuration, productId: string): number {
  const entry = config.entries[productId];
  if (!entry) return 0;
  return entry.quantities[entry.activeVariantId] ?? 0;
}

/** Distinct products in a step that have any variant quantity > 0. */
export function stepSelectedCount(config: Configuration, stepId: string): number {
  const step = stepById[stepId];
  if (!step) return 0;
  return step.productIds.filter((pid) => productTotalQty(config, pid) > 0).length;
}

/** One review line per (product, variant) with quantity > 0, in catalog order. */
export function reviewLines(config: Configuration): ReviewLine[] {
  const lines: ReviewLine[] = [];
  for (const product of catalog.products) {
    const entry = config.entries[product.id];
    if (!entry) continue;
    for (const variantId of getVariantIds(product)) {
      const quantity = entry.quantities[variantId] ?? 0;
      if (quantity <= 0) continue;
      lines.push({
        productId: product.id,
        variantId,
        category: product.category,
        name: product.title,
        variantLabel: getVariantLabel(product, variantId),
        image: product.image,
        quantity,
        unitPriceCents: getUnitPriceCents(product, variantId),
        compareAtCents: getCompareAtCents(product, variantId),
        priceSuffix: product.priceSuffix,
        selectable: product.selectable,
        required: product.required,
      });
    }
  }
  return lines;
}

export interface ReviewGroup {
  category: Category;
  label: string;
  lines: ReviewLine[];
}

/** Review lines grouped by category, in fixed display order, skipping empty groups. */
export function groupedReviewLines(config: Configuration): ReviewGroup[] {
  const lines = reviewLines(config);
  return CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    lines: lines.filter((l) => l.category === category),
  })).filter((group) => group.lines.length > 0);
}

// Subscription (priceSuffix) items are shown but excluded from the one-time total.
function isOneTime(line: ReviewLine): boolean {
  return !line.priceSuffix;
}

export function subtotalCents(config: Configuration): number {
  return reviewLines(config)
    .filter(isOneTime)
    .reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
}

export function compareAtTotalCents(config: Configuration): number {
  return reviewLines(config)
    .filter(isOneTime)
    .reduce((sum, l) => sum + l.compareAtCents * l.quantity, 0);
}

export function savingsCents(config: Configuration): number {
  return Math.max(0, compareAtTotalCents(config) - subtotalCents(config));
}

export function totalCents(config: Configuration): number {
  return subtotalCents(config) + (catalog.shippingCents ?? 0);
}
