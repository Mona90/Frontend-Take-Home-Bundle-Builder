# Tasks: Bundle Builder

**Input**: Design documents from `specs/001-bundle-builder/`
**Prerequisites**: plan.md, spec.md (required); research.md, data-model.md, contracts/, quickstart.md

**Tests**: Focused tests are included for the high-risk logic only (variant quantities,
persistence round-trip, money/selectors), per plan.md. Not blanket coverage.

**Organization**: Grouped by user story so each story is an independently testable increment.

## Format: `[ID] [P?] [Story?] Description with file path`

- **[P]**: parallelizable (different files, no dependency on an incomplete task)
- **[Story]**: US1–US6 for user-story tasks; Setup/Foundational/Polish carry no story label

---

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Scaffold a Vite + React + TypeScript app at repo root (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`)
- [ ] T002 [P] Install and configure Tailwind CSS (`tailwind.config.js`, `postcss.config.js`, `@tailwind` directives in `src/index.css`)
- [ ] T003 [P] Add design tokens (palette, spacing scale, radii, font sizes from the design) to `tailwind.config.js` and CSS variables in `src/index.css`
- [ ] T004 [P] Create the source folder structure `src/{data,types,lib,state,components/{builder,review,ui}}` and `public/images/`
- [ ] T005 [P] Add the state dependency and confirm npm scripts `dev`/`build`/`preview`/`test` in `package.json`; ensure `.gitignore` covers `node_modules`, `dist`

**Checkpoint**: `npm install && npm run dev` serves a blank two-column shell.

## Phase 2: Foundational (Blocking Prerequisites)

*Must complete before user-story work. This is the data + state backbone every story reads.*

- [ ] T006 [P] Define catalog & configuration types in `src/types/catalog.ts` (Step, Product, Variant, Category, Configuration, ProductConfig) per data-model.md
- [ ] T007 Author the data source `src/data/catalog.json` (4 steps; seed products, variants, badges, prices in cents, price suffixes; `seed` quantities matching the design) conforming to `contracts/catalog.schema.json`
- [ ] T008 [P] Implement integer-cents money helpers (format to currency, sums) in `src/lib/money.ts`
- [ ] T009 Implement catalog load + shape validation + seed-configuration builder (synthetic `"default"` variant for variant-less products) in `src/lib/catalog.ts`
- [ ] T010 Implement the store as the single source of truth (`configuration` + actions `setActiveVariant`, `setQuantity`, `increment`, `decrement`, `saveForLater`, `resetToSeed`) in `src/state/store.ts`
- [ ] T011 Implement persistence (versioned `localStorage` load/save, validate on load, seed fallback on corruption) in `src/state/persistence.ts` and wire store initialization
- [ ] T012 Implement derived selectors (`productTotalQty`, `activeVariantQty`, `stepSelectedCount`, `reviewLines`, `subtotalCents`, `compareAtTotalCents`, `savingsCents`, `totalCents`) in `src/state/selectors.ts`
- [ ] T013 [P] Build shared UI primitives — `QuantityStepper` (decrement disabled at 0), `Badge`, `Price` (compare-at + active) in `src/components/ui/`
- [ ] T014 Assemble the two-column layout shell (Builder | ReviewPanel) in `src/App.tsx`

**Checkpoint**: store + selectors return correct seeded values (verifiable in a scratch render).

## Phase 3: User Story 1 - Build a system and watch it update live (Priority: P1) 🎯 MVP

**Goal**: Choosing products updates cards, the review panel, and the total live.

**Independent Test**: Add camera quantities; the card highlights, a line appears under
Cameras, and the total recalculates; decrement to 0 removes it.

- [ ] T015 [US1] Build `ProductCard` (image, title, description, optional badge, Learn More, price, stepper bound to active-variant qty; selected state when product total > 0) in `src/components/builder/ProductCard.tsx`
- [ ] T016 [US1] Build `Builder` + `Step` to render a step's products (start with Step 1 cameras) in `src/components/builder/Builder.tsx`, `Step.tsx`
- [ ] T017 [US1] Build `ReviewPanel` + `ReviewGroup` + `ReviewLine` grouping selected items by category in fixed order in `src/components/review/`
- [ ] T018 [US1] Build `Totals` (shipping row, satisfaction-guarantee badge, financing line, total with struck-through pre-discount, savings callout, Checkout button, Save link) in `src/components/review/Totals.tsx`
- [ ] T019 [US1] Wire card selected state and live review/total updates through the store + selectors

**Checkpoint**: US1 fully works on Step 1 — this is the MVP.

## Phase 4: User Story 2 - Track each variant separately (Priority: P1)

**Goal**: Per-variant quantities; stepper bound to the active variant; each variant a line.

**Independent Test**: Red ×2 → select Blue → stepper reads 0, review still shows Red ×2;
add Blue → separate line.

- [ ] T020 [US2] Build `VariantSelector` (color chips: swatch + label) in `src/components/builder/VariantSelector.tsx`
- [ ] T021 [US2] Bind the card stepper to the active variant; selecting a chip switches the active variant without changing any counts (uses `setActiveVariant`)
- [ ] T022 [US2] Render one review line per (product, variant) with quantity > 0
- [ ] T023 [P] [US2] Unit test the variant behavior (Red ×2 → Blue reads 0; review keeps Red ×2; adding Blue yields a separate line) in `src/state/__tests__/variants.test.ts`

**Checkpoint**: the variant example behaves exactly as specified.

## Phase 5: User Story 3 - Move through the four steps (Priority: P2)

**Goal**: Accordion navigation with correct chevrons, counts, and Next.

**Independent Test**: Only Step 1 open on load; opening another collapses the prior; open
step shows up-chevron + accurate "N selected"; Next advances.

- [ ] T024 [US3] Build `StepHeader` ("STEP X OF 4", icon, title, up/down chevron, "N selected") in `src/components/builder/StepHeader.tsx`
- [ ] T025 [US3] Implement accordion behavior in `Builder` (Step 1 open on load; one open at a time; expand/collapse)
- [ ] T026 [US3] Add the "Next: …" button that expands the following step
- [ ] T027 [P] [US3] Wire `stepSelectedCount` into the header count

**Checkpoint**: all four steps navigate correctly.

## Phase 6: User Story 4 - Adjust quantities from the review panel (Priority: P2)

**Goal**: Review-line steppers edit the same state; cards/counters/total stay in sync.

**Independent Test**: Change a review line's quantity; the card stepper and total match.

- [ ] T028 [US4] Ensure `ReviewLine` uses the shared `QuantityStepper` writing to the same (product, variant) store entry
- [ ] T029 [US4] Verify sync across card ↔ review ↔ counter ↔ total on review-side edits (manual walkthrough; add assertion to selectors test if useful)

**Checkpoint**: no divergence between duplicated steppers.

## Phase 7: User Story 5 - Save the system and return to it later (Priority: P2)

**Goal**: Save persists the full configuration; return restores it exactly.

**Independent Test**: Configure, Save, reload → identical configuration; corrupt storage → seed.

- [ ] T030 [US5] Wire "Save my system for later" to `store.saveForLater()`
- [ ] T031 [US5] Restore a saved configuration on load with precedence over the seed; corrupt/invalid → seed fallback
- [ ] T032 [P] [US5] Unit test the persistence round-trip (save → restore equality; corrupt blob → seed) in `src/state/__tests__/persistence.test.ts`

**Checkpoint**: save/leave/return restores exactly.

## Phase 8: User Story 6 - Checkout placeholder (Priority: P3)

**Goal**: Checkout acknowledges with a placeholder only.

**Independent Test**: Click Checkout → confirmation shown; no navigation.

- [ ] T033 [US6] Make the Checkout button show a placeholder confirmation (no navigation/payment) in `src/components/review/Totals.tsx`

## Phase 9: Polish & Cross-Cutting Concerns

- [ ] T034 [P] Responsive pass: two columns stack into one coherent column with no horizontal overflow down to 360px
- [ ] T035 [P] Fidelity pass against the design (spacing, colors, radii, and selected/active/disabled states)
- [ ] T036 [P] Add placeholder product images under `public/images/` and reference them from `catalog.json`
- [ ] T037 [P] Unit tests for money + selectors (subtotal/compare-at/savings/total in cents) in `src/lib/__tests__/money.test.ts`, `src/state/__tests__/selectors.test.ts`
- [ ] T038 [P] Write `README.md`: clean-clone run instructions, decisions, tradeoffs, and anything unfinished
- [ ] T039 Final: `npm run build` clean; remove dead code and any unused dependency

## Dependencies & Execution Order

- **Setup (P1)** → **Foundational (P2)** → **User stories** → **Polish (P9)**.
- Within user stories: **US1 first (MVP)**. Then US2 (extends the card + review lines),
  US3 (accordion around the Builder), US4 (extends ReviewLine), US5 (store/persistence —
  can proceed right after Foundational, independent of the UI), US6 (extends Totals).
- Cross-story: US2/US4 depend on US1's ProductCard/ReviewLine; US3 depends on US1's
  Builder; US6 depends on US1's Totals; US5 depends only on the Foundational store.

## Parallel Example

```
# Foundational, different files, can run together:
T006 (types), T008 (money), T013 (ui primitives)

# Polish, independent:
T034 (responsive), T035 (fidelity), T036 (images), T037 (tests), T038 (README)
```

## Implementation Strategy

- **MVP = Phase 1 + Phase 2 + Phase 3 (US1)** — a working, live-updating builder on Step 1.
- Deliver incrementally by priority: US1 → US2 → US3/US4/US5 → US6 → Polish.
- The state layer is isolated behind `store.ts` + `selectors.ts`, so the state library is
  swappable (e.g. Zustand ↔ Context+useReducer) without touching components.
