# Bundle Builder

A multi-step **bundle builder** with a live review panel, built as a React prototype.
The left column is a four-step accordion (cameras → plan → sensors → extra protection);
the right column is a "Your security system" panel that reflects the configuration live.
Everything renders from a JSON catalog, a single store is the source of truth, and the
configuration is saved to `localStorage`.

## Quick start

Requires **Node.js ≥ 18** and npm.

```bash
npm install
npm run dev        # start the dev server (prints a localhost URL)
```

Other scripts:

```bash
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
npm test           # run the unit tests
npm run typecheck  # tsc --noEmit
```

The app builds and runs from a clean clone with no extra setup.

## What's implemented

- **Four-step accordion** — Step 1 open on load, one step open at a time, `STEP X OF 4`
  headers with an icon, an "N selected" count, up/down chevrons, and a "Next: …" button.
- **Data-driven product cards** — badge, image, title, description, "Learn More", optional
  variant selector, quantity stepper, and struck-through compare-at + active price. Each
  card renders only the elements that product actually has. A card with quantity > 0 shows
  its selected (highlighted) state.
- **Variant-level quantities** — each color has its own count; the card's stepper is bound
  to the active variant; the review panel shows each variant with qty > 0 as its own line.
- **Live review panel** — items grouped under Cameras / Sensors / Accessories / Plan, each
  with its own stepper, plus shipping, a guarantee badge, a financing line, the total (with
  the pre-discount amount struck through), a savings callout, Checkout, and Save.
- **Steppers stay in sync** — the card stepper and the review-panel stepper are the same
  component writing to the same store entry, so they can't diverge.
- **Persistence** — "Save my system for later" writes the configuration to `localStorage`;
  it's restored exactly on reload, with a fallback to the seeded default if the stored data
  is missing/corrupt/stale.
- **Checkout** — a placeholder confirmation (no real checkout).
- **Responsive** — two columns on desktop, stacking to a single coherent column on phones.

## Architecture

```
src/
├── data/catalog.json      # THE data source (steps, products, variants, pricing, seed)
├── types/catalog.ts       # domain types
├── lib/
│   ├── catalog.ts         # load + validate catalog, build the seed configuration
│   ├── money.ts           # integer-cents helpers + formatting
│   └── cn.ts              # classnames joiner
├── state/
│   ├── store.ts           # Zustand store: configuration + actions (single source of truth)
│   ├── selectors.ts       # derived review lines, step counts, totals — never stored
│   └── persistence.ts     # localStorage load/save + validation + fallback
└── components/
    ├── ui/                # QuantityStepper, Badge, Price, ProductThumb, icons
    ├── builder/           # Builder, Step, StepHeader, ProductCard, VariantSelector
    └── review/            # ReviewPanel, ReviewGroup, ReviewLine, Totals
```

**Single source of truth.** The store holds a `Configuration`: per product, an
`activeVariantId` and a `quantities` map keyed by variant id. Every visible number — a
card's stepper, a review line, the "N selected" counter, the total — is a pure derivation
of that state (see `selectors.ts`). This is why the two steppers stay in sync and why the
"add 2 Red → switch to Blue → stepper reads 0, Red ×2 still in the summary" behavior falls
out for free. Variant-less products use one implicit `"default"` variant so everything is
handled uniformly.

**Money in integer cents.** All prices are cents; totals are summed as integers and only
formatted to currency at render, so there's no floating-point drift.

**Persistence.** Only the configuration is serialized, under a versioned key
(`bundle-builder:v1`). On load it's validated against the catalog; anything invalid falls
back to the seed.

## Data

Edit `src/data/catalog.json` to change products, variants, badges, prices (in cents),
steps, or the seeded quantities — no code changes needed. The shape is pinned by
`specs/001-bundle-builder/contracts/catalog.schema.json`.

## Decisions & tradeoffs

- **Vite + React + TypeScript + Tailwind** — fastest clean-clone run and good fit for
  matching a design with responsive breakpoints.
- **Zustand** for state — one tiny global store lets the two columns share the same source
  of truth without prop-drilling. The layer is isolated behind `store.ts`/`selectors.ts`,
  so it's swappable.
- **Placeholder images** — real product photography isn't provided, so category-tinted SVG
  placeholders are generated into `public/images` (`scripts/gen-placeholders.mjs`). Swapping
  in real images is a data/file change only.
- **Representative prices** — the price/discount figures are seeded from the visible design
  (badge percentages match), so the derived total is a plausible bundle total rather than a
  pixel-exact copy of the mockup's number.
- **Subscription plan** — the "/mo" plan is shown but excluded from the one-time total.
- **Variant chip highlight** — per the brief, chip selection styling is kept minimal; the
  focus is the selection-and-quantity behavior flowing through to the review panel.

## Testing

Focused unit tests cover the parts most likely to be subtly wrong:

- `variants.test.ts` — per-variant quantities, active-variant binding, separate review lines.
- `selectors.test.ts` — seeded subtotal/compare-at/savings/total in cents, step counts.
- `persistence.test.ts` — save/load round-trip and corrupt/stale fallback.
- `app.smoke.test.tsx` — the full app renders with the seeded system.

```bash
npm test
```

## Not done / possible next steps

- A pixel-exact fidelity pass against the Figma (exact tokens/spacing) — the current UI is
  built faithfully from the screenshots.
- Real product imagery and copy.
- A small backend to serve the catalog JSON (bonus; currently a local file).
- Broader E2E coverage (e.g. Playwright) beyond the current unit + render tests.

## Spec-driven planning

This project was planned with Spec Kit. The spec, plan, data model, contract, and task
breakdown live under `specs/001-bundle-builder/`.
