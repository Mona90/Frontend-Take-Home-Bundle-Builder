# Phase 1 Data Model: Bundle Builder

Two layers: the **catalog** (static data, loaded from JSON) and the **configuration**
(mutable state, the single source of truth). Everything on screen is derived from these.

## Catalog (static, from `catalog.json`)

### Category

Enum: `"cameras" | "sensors" | "accessories" | "plan"`. Drives the review-panel grouping
order (Cameras → Sensors → Accessories → Plan).

### Step

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | e.g. `"cameras"` |
| `index` | number | 1–4, used for "STEP X OF 4" |
| `title` | string | e.g. "Choose your cameras" |
| `icon` | string | icon key |
| `productIds` | string[] | ordered products shown in this step |

### Product

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | unique |
| `category` | Category | maps the product into a review group |
| `stepId` | string | which step it appears in |
| `title` | string | |
| `description` | string? | short blurb (optional) |
| `badge` | string? | e.g. "Save 22%" (optional) |
| `learnMoreUrl` | string? | placeholder link (optional) |
| `image` | string | asset path |
| `priceCents` | number | active price, integer cents |
| `compareAtCents` | number? | struck-through price (optional) |
| `priceSuffix` | string? | e.g. "/mo" for the plan (optional) |
| `variants` | Variant[]? | omitted/empty ⇒ no selector |
| `selectable` | boolean | false ⇒ shown in review with no add-control (e.g. required hub, seeded plan) |
| `required` | boolean? | e.g. "Wyze Sense Hub (Required)" |

### Variant

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | unique within product |
| `label` | string | e.g. "Black" |
| `swatch` | string | color hex or thumbnail path |
| `priceCents` | number? | overrides product price if present |
| `compareAtCents` | number? | optional per-variant compare-at |

**Validation** (checked by `lib/catalog.ts` against `contracts/catalog.schema.json`):
every `Step.productIds` and `Product.stepId` cross-reference resolves; ids unique;
cents are non-negative integers; a product with `variants` has ≥1 variant.

## Configuration (mutable, the source of truth)

```
Configuration = {
  entries: Record<productId, ProductConfig>
}

ProductConfig = {
  activeVariantId: string          // which variant the card stepper is bound to
  quantities: Record<variantId, number>   // per-variant counts (>= 0)
}
```

- Variant-less products use a single synthetic variant id `"default"`.
- Seed configuration is built from the catalog so the initial render matches the design
  (FR-002): it sets the pre-populated quantities (e.g. Wyze Cam v4 ×2, Sense Motion ×2,
  Sense Hub ×1, MicroSD ×2, Cam Unlimited ×1) and each product's `activeVariantId`.

### Actions (store)

| Action | Effect |
|--------|--------|
| `setActiveVariant(productId, variantId)` | changes which variant the card stepper binds to; **does not** touch quantities (FR-008) |
| `setQuantity(productId, variantId, qty)` | clamps to ≥ 0; sets that variant's count (FR-005/006) |
| `increment/decrement(productId, variantId)` | convenience over `setQuantity` |
| `saveForLater()` | writes configuration to localStorage (FR-018) |
| `resetToSeed()` | restores the seeded default |

## Derived values (selectors — never stored)

| Selector | Definition |
|----------|-----------|
| `productTotalQty(productId)` | sum of all variant quantities for the product → drives card selected state (FR-004) |
| `activeVariantQty(productId)` | `quantities[activeVariantId]` → the number the card stepper shows (FR-007) |
| `stepSelectedCount(stepId)` | count of products in the step with `productTotalQty > 0` (FR-014) |
| `reviewLines()` | one line per (product, variant) with qty > 0, plus every `selectable:false` seeded item; grouped by category in fixed order (FR-010) |
| `subtotalCents()` | Σ line.qty × line.unitPriceCents |
| `compareAtTotalCents()` | Σ line.qty × (line.compareAtCents ?? line.unitPriceCents) |
| `savingsCents()` | `compareAtTotalCents − subtotalCents` (FR-013) |
| `totalCents()` | subtotal (+ static shipping = free in seed) |

## Relationships

- Step **1..\*** Product (via `productIds` / `stepId`).
- Product **1..\*** Variant (0 variants ⇒ one implicit `default`).
- Configuration references Product and Variant ids; it stores no denormalized labels or
  prices, so catalog edits never require touching saved state (only ids must remain stable).

## State transitions (per variant quantity)

```
qty 0  --increment-->  qty 1 .. n         (card enters selected state at ≥1)
qty n  --decrement-->  qty n-1
qty 1  --decrement-->  qty 0              (review line removed; card unselected; decrement disabled)
```
