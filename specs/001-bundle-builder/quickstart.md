# Quickstart & Manual Validation: Bundle Builder

## Prerequisites

- Node.js ≥ 18 and npm.

## Run from a clean clone

```bash
git clone <repo-url>
cd bundle-builder
npm install
npm run dev          # starts Vite dev server, prints a localhost URL
```

Build / preview a production bundle:

```bash
npm run build
npm run preview
```

Run the focused tests:

```bash
npm test
```

## Manual validation walkthrough

Each scenario maps to acceptance criteria in [spec.md](./spec.md).

1. **Seeded load (FR-002, SC-002)** — Open the app with empty `localStorage`. Step 1 is
   expanded; the review panel already lists the seeded cameras, sensors, accessory, and
   plan with the design's quantities and total.

2. **Build live (US1)** — In Step 1, increase a camera's quantity. Its card enters the
   selected/highlighted state and it appears in the review panel under **Cameras**; the
   total updates immediately. Decrease it back to 0 — the card unselects and the line
   disappears.

3. **Variant tracking (US2, SC-003)** — On a product with color chips: with "Red" active,
   set quantity to 2. Select "Blue" — the card's stepper now reads **0**; the review panel
   still shows **Red ×2**. Add 1 Blue — a separate **Blue ×1** line appears.

4. **No-variant product (FR-009)** — The doorbell shows no color selector; its single
   stepper controls its quantity directly.

5. **Accordion (US3)** — Only Step 1 is open on load (up-chevron + "N selected"); others
   show a down-chevron. Open another step — the previous one collapses. "Next: …" advances
   to the following step. The open step's "N selected" equals the number of distinct
   products with quantity > 0 in it.

6. **Review-panel steppers sync (US4, FR-017)** — Change a quantity from a review line;
   the matching card's stepper and the total update in lock-step.

7. **Save & restore (US5, SC-004)** — Configure a non-trivial system, click **Save my
   system for later**, reload the page. The configuration is restored exactly (same
   products, variants, quantities, total).

8. **Corrupt-state fallback (edge case)** — Put an invalid value in the storage key and
   reload; the app loads the seeded default instead of erroring.

9. **Checkout stub (US6, FR-020)** — Click **Checkout**: a placeholder confirmation shows;
   no real navigation.

10. **Responsive (FR-022, SC-006)** — Narrow the viewport to ~360px. The two columns stack
    into one coherent column with no horizontal scrollbar; all controls remain usable.
