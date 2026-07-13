# Bundle Builder Constitution

The bundle builder is a two-column product configurator: a multi-step accordion
on the left and a live "Your security system" review panel on the right. These
principles govern how it is planned and built.

## Core Principles

### I. Design Fidelity First

Desktop output MUST match the provided design in layout, spacing, typography,
color, corner radii, and element states (selected/unselected cards, active/
inactive variant chips, disabled steppers). Visual states are part of the spec,
not optional polish. When a value is ambiguous, capture it as a design token and
record the assumption rather than guessing silently.

### II. Data-Driven Rendering

The UI MUST render from a JSON data source, never from hardcoded per-product
markup. Adding, removing, or editing a product, variant, badge, or price MUST be
possible by editing data alone. Seed data MUST make the app load looking exactly
like the design, including pre-populated review-panel items.

### III. Single Source of Truth for State

Configuration state is the one authority; every view (product card stepper,
review-panel line, "N selected" counter, total) is DERIVED from it. Quantities
are tracked per variant, not per product. The same logical quantity MUST never be
stored in two places — steppers stay in sync because they read and write the same
state.

### IV. Responsive & Usable

Desktop matches the design; smaller viewports MUST remain usable and visually
coherent down to a phone. Responsiveness is a requirement, not a stretch goal.

### V. Persistence Correctness

"Save my system for later" MUST persist the full configuration client-side and
restore it exactly on reload or return visit. Save → leave → return MUST yield an
identical configuration.

### VI. Clean, Runnable Deliverable

The repo MUST build and run from a clean clone with documented install + start
steps. Code MUST be readable and componentized (small, focused units). The README
MUST note decisions, tradeoffs, and anything unfinished.

## Additional Constraints

- Client-side only is acceptable; a backend for the JSON is a bonus, not required.
- No dead code or unused dependencies in the delivered repo.
- Prefer standard, well-supported libraries over hand-rolled infrastructure.

## Development Workflow

Work follows the Spec-Driven flow: specify → plan → tasks → implement. Each user
story is independently testable. The Constitution Check in the plan MUST pass (or
record a justified exception) before implementation begins.

## Governance

This constitution guides planning and implementation decisions. Amendments are
made by editing this file and bumping the version below.

**Version**: 1.0.0 | **Ratified**: 2026-07-13 | **Last Amended**: 2026-07-13
