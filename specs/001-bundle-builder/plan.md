# Implementation Plan: Bundle Builder

**Branch**: `001-bundle-builder` | **Date**: 2026-07-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-bundle-builder/spec.md`

## Summary

Build a two-column bundle builder as a React prototype: a four-step accordion on the
left and a live review panel on the right. All content renders from a single JSON
catalog. A single client-side store holds the shopper's **configuration** (per-variant
quantities + active variant per product) as the one source of truth; every visible
number (card stepper, review line, "N selected" counter, total) is a pure derivation of
that state. The configuration is persisted to `localStorage` and restored exactly on
return. Money is handled in integer cents to keep totals exact.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18
**Build Tool**: Vite 5
**Primary Dependencies**: react, react-dom, zustand (state), tailwindcss (styling)
**Data**: local JSON catalog at `src/data/catalog.json` (bonus backend not planned)
**Storage**: `localStorage` (single versioned key holding the serialized configuration)
**Testing**: Vitest + @testing-library/react for the high-risk logic (variant quantities,
totals, persistence round-trip). Tests are scoped to logic that is easy to get wrong,
not blanket coverage — this is a prototype.
**Target Platform**: modern evergreen browsers; desktop match + responsive to ~360px
**Project Type**: single-page web frontend
**Performance Goals**: selection/variant/quantity changes reflected within one render;
no manual refresh
**Constraints**: data-driven (no hardcoded per-product markup); exact save/restore;
integer-cents money
**Scale/Scope**: 4 steps, ~10 seed products, a handful of variants, one review panel

## Constitution Check

*GATE: must pass before Phase 0; re-checked after Phase 1.*

| Principle | Compliance |
|-----------|-----------|
| I. Design Fidelity First | Design tokens (color/spacing/radii/type) centralized in Tailwind config + CSS vars; components render every required state (selected/unselected card, active/inactive chip, disabled stepper). |
| II. Data-Driven Rendering | Everything renders from `catalog.json`; adding/editing a product/variant/badge/price is data-only. |
| III. Single Source of Truth | One Zustand store holds `configuration`; cards, counters, review lines, totals are pure selectors — no duplicated quantity state. |
| IV. Responsive & Usable | Tailwind responsive utilities; two columns collapse to a single coherent column with no horizontal overflow at 360px. |
| V. Persistence Correctness | `persistence.ts` serializes only the configuration under a versioned key; validates on load; falls back to seed on corruption. |
| VI. Clean, Runnable Deliverable | Standard Vite scripts (`npm install`, `npm run dev`, `npm run build`); README with run steps + decisions; no dead code/unused deps. |

**Result**: PASS — no deviations. Complexity Tracking is empty.

## Project Structure

### Documentation (this feature)

```
specs/001-bundle-builder/
├── spec.md
├── plan.md              # this file
├── research.md          # Phase 0 decisions
├── data-model.md        # Phase 1 entities + derivations
├── quickstart.md        # Phase 1 run + manual validation
├── contracts/
│   └── catalog.schema.json   # JSON Schema for the data source
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```
bundle-builder/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── images/                # product images / placeholder assets
└── src/
    ├── main.tsx
    ├── App.tsx                 # two-column layout shell
    ├── index.css               # Tailwind entry + design tokens (CSS vars)
    ├── data/
    │   └── catalog.json        # THE data source (steps, products, variants, pricing, seed)
    ├── types/
    │   └── catalog.ts          # Catalog/Product/Variant/Configuration types
    ├── lib/
    │   ├── money.ts            # integer-cents helpers + formatting
    │   └── catalog.ts          # load + validate catalog, build seed configuration
    ├── state/
    │   ├── store.ts            # Zustand store: configuration + actions
    │   ├── selectors.ts        # derived review lines, step counts, totals
    │   └── persistence.ts      # localStorage load/save + fallback
    └── components/
        ├── builder/
        │   ├── Builder.tsx
        │   ├── Step.tsx
        │   ├── StepHeader.tsx
        │   ├── ProductCard.tsx
        │   └── VariantSelector.tsx
        ├── review/
        │   ├── ReviewPanel.tsx
        │   ├── ReviewGroup.tsx
        │   ├── ReviewLine.tsx
        │   └── Totals.tsx
        └── ui/
            ├── QuantityStepper.tsx   # shared by cards + review lines
            ├── Badge.tsx
            └── Price.tsx
```

**Structure Decision**: Feature-folder layout (`builder/`, `review/`, `ui/`) with a thin
`state/` layer and a `lib/` for pure helpers. The shared `QuantityStepper` is the same
component on cards and review lines — both read/write the same store, which is how the two
steppers stay in sync (Principle III) without any prop threading.

## Phase 0: Outline & Research

All Technical Context items are decided (no open NEEDS CLARIFICATION). Key decisions and
alternatives are recorded in [research.md](./research.md): state library choice, the
per-variant quantity model (with a synthetic "default" variant for variant-less products),
integer-cents money, the persistence strategy, and the image/asset approach.

## Phase 1: Design & Contracts

- Entities and the derivation rules (review lines, counts, totals) → [data-model.md](./data-model.md).
- The data source shape is pinned by a JSON Schema → [contracts/catalog.schema.json](./contracts/catalog.schema.json).
- Run instructions and a manual validation walkthrough mapping to the acceptance
  scenarios → [quickstart.md](./quickstart.md).
- Agent context: a project `CLAUDE.md` points at this plan for future sessions.

**Post-Design Constitution Re-Check**: PASS — the data-model and contract keep rendering
data-driven and state single-sourced; no new complexity introduced.

## Complexity Tracking

No constitution deviations — table intentionally empty.
