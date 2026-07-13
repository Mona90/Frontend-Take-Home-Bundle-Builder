# Phase 0 Research: Bundle Builder

All decisions below were settled up front; there are no unresolved clarifications.

## D1. Build tool & framework — Vite + React + TypeScript

- **Decision**: Vite 5 + React 18 + TypeScript.
- **Rationale**: Fastest path to a clean `npm install && npm run dev`; first-class TS;
  trivial for a reviewer to run from a clean clone (SC-005). React is required by the brief.
- **Alternatives**: Next.js (SSR/routing unnecessary for a single-screen prototype and
  heavier to run); CRA (deprecated, slow).

## D2. Styling — Tailwind CSS with centralized design tokens

- **Decision**: Tailwind CSS; design tokens (palette, spacing scale, radii, font sizes)
  defined once in `tailwind.config.js` + CSS variables in `index.css`.
- **Rationale**: Utility classes make pixel-fidelity and responsive breakpoints fast and
  local to the markup; centralized tokens keep colors/radii consistent with the design
  (Principle I) and avoid magic values scattered across files.
- **Alternatives**: CSS Modules (more files, manual responsive plumbing); styled-components
  (runtime cost, extra dep); plain CSS (harder to keep consistent).

## D3. State management — Zustand as single source of truth

- **Decision**: One Zustand store holds `configuration`; all views subscribe via selectors.
- **Rationale**: The card stepper and the review-panel stepper must edit the *same*
  quantity. A single global store means both are thin views over one value, so they cannot
  diverge (Principle III, FR-017). Zustand is tiny, unopinionated, and avoids prop-drilling
  between the two columns. Selectors keep derived values (counts, totals) out of state.
- **Alternatives**: Context + useReducer (works, but more boilerplate and coarse
  re-renders without extra memoization); Redux Toolkit (overkill for this scope); lifting
  state to `App` and threading props (brittle, couples the two columns).

## D4. Variant-quantity model — per-variant counts with a synthetic default variant

- **Decision**: Store quantities as `productId → { activeVariantId, quantities: Record<variantId, number> }`.
  Products without variants get one synthetic variant (`"default"`), so all products are
  handled uniformly.
- **Rationale**: Directly models the hard requirement that each variant has its own count
  and the stepper is bound to the active variant (FR-006–FR-009, US2). The synthetic
  default removes branching between variant and non-variant products.
- **Alternatives**: A single quantity per product with a separate variant map (cannot
  represent Red ×2 + Blue ×1 simultaneously); a flat list of line items (harder to bind a
  card's stepper to "the active variant").

## D5. Money — integer cents

- **Decision**: Represent every price in integer cents; format to currency only at render.
- **Rationale**: Avoids floating-point drift when summing quantities × prices and computing
  the struck-through pre-discount total and savings (FR-013, SC-001). Makes totals exactly
  reproducible.
- **Alternatives**: Floating-point dollars (rounding errors in sums); a money library
  (unnecessary dependency for fixed-currency display).

## D6. Persistence — localStorage, versioned key, configuration-only

- **Decision**: Serialize only the `configuration` (not derived values) under a versioned
  key (e.g. `bundle-builder:v1`). On load: parse → validate shape against the catalog →
  restore; on any failure, fall back to the seeded default.
- **Rationale**: Meets exact save/restore (FR-018/019, US5) while keeping stored data small
  and forward-safe. Validating against the catalog prevents a stale/corrupt blob from
  breaking load (edge case in spec).
- **Alternatives**: Persist the whole store via `zustand/middleware` `persist` (convenient,
  but persists more than needed and couples storage format to store internals); IndexedDB
  (overkill).

## D7. Testing — focused Vitest on high-risk logic

- **Decision**: Vitest + @testing-library/react. Cover: selectors (review lines, step
  counts, totals in cents), the variant switch behavior (Red ×2 → Blue reads 0), and the
  persistence round-trip. Not aiming for blanket coverage.
- **Rationale**: These are the parts most likely to be subtly wrong and are the explicit
  acceptance scenarios (SC-003, SC-004). Cheap to test at the logic layer.
- **Alternatives**: No tests (risky for the variant logic); full E2E (Playwright) — more
  setup than a prototype warrants, though noted as a possible extension.

## D8. Product imagery — local placeholder assets

- **Decision**: Ship lightweight local placeholder images (or simple SVG/box placeholders)
  under `public/images`, referenced by path from the catalog.
- **Rationale**: Real product photography isn't provided and shouldn't be hotlinked. Keeping
  image paths in the catalog preserves data-driven rendering; swapping in real assets is a
  data/file change only. This is a documented tradeoff in the README.
- **Alternatives**: Hotlink external images (fragile, offline-hostile); omit images (breaks
  fidelity).
