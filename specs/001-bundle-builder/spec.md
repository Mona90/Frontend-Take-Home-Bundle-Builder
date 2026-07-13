# Feature Specification: Bundle Builder

**Feature Branch**: `001-bundle-builder`
**Created**: 2026-07-13
**Status**: Draft
**Input**: Frontend take-home — rebuild the provided design as a working React prototype: a multi-step bundle builder with a live review panel beside it.

## Overview

The Bundle Builder is a two-column shopping experience that lets a shopper assemble
a security system. The **left column** is a vertical, four-step accordion that walks
the shopper through the build (cameras → plan → sensors → extra protection). The
**right column** is a live "Your security system" review panel that always reflects
the current configuration — the items chosen, their quantities, and the running
total.

The core value is immediacy: every selection, variant switch, or quantity change is
reflected instantly and consistently everywhere it appears (product card, review
panel, step counter, and total). The shopper can save the configuration and return
later to find it exactly as they left it. The experience must match the provided
design on desktop and remain usable and coherent down to phone width.

## Clarifications

- The design fully shows Step 1 (**Choose your cameras**) and the review panel. The
  product catalogs for Step 2 (Plan), Step 3 (Sensors), and Step 4 (Extra protection)
  are inferred from the review panel's pre-populated items and the visible design.
  See **Assumptions**; the catalog is data-driven and can be adjusted without code
  changes.
- "Distinct products selected" for the step counter counts a **product** with any
  variant quantity > 0 as one, regardless of how many variants or units are chosen
  (see FR-014).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build a system and watch it update live (Priority: P1)

A shopper opens the builder (Step 1 expanded) and starts choosing cameras. As they
add units, each chosen product appears in the review panel under the correct
category heading, and the total updates immediately.

**Why this priority**: This is the heart of the product — assembling a system and
seeing it reflected live. Without it there is no builder.

**Independent Test**: Load the app, add quantities to one or more camera products,
and confirm the review panel lists exactly those items with correct quantities and a
correctly recalculated total.

**Acceptance Scenarios**:

1. **Given** the builder on load, **When** the shopper increases a product's quantity
   to 1 or more, **Then** the product's card shows its selected/highlighted state and
   the product appears as a line in the review panel under its category.
2. **Given** a product with quantity ≥ 1, **When** the shopper changes its quantity,
   **Then** the review-panel line quantity and the running total update immediately.
3. **Given** a product at quantity 1, **When** the shopper decreases it to 0, **Then**
   the card returns to its unselected state and the item is removed from the review
   panel.

### User Story 2 - Track each variant separately (Priority: P1)

For products offered in multiple colors, the shopper can build up quantities of
different variants independently. Selecting a color makes it the active variant and
the card's stepper reads and edits that variant's own count.

**Why this priority**: Explicitly called out as the key behavior to get right.
Variant-level quantity tracking is a correctness requirement, not a nicety.

**Independent Test**: On a product with variants, add 2 of "Red", switch the chip to
"Blue" and confirm the stepper reads 0; the review panel still shows Red ×2, and
adding Blue produces a second, separate line.

**Acceptance Scenarios**:

1. **Given** a variant product showing "Red" with quantity 2, **When** the shopper
   selects "Blue", **Then** the card's stepper shows 0 (Blue's count) and the Red ×2
   remains untouched in the review panel.
2. **Given** Red ×2 and Blue ×1 on the same product, **When** the review panel
   renders, **Then** it shows two separate lines (one per variant with quantity > 0).
3. **Given** a product with no variants (e.g. the doorbell), **When** it is shown,
   **Then** no variant selector appears and the single stepper controls that product.

### User Story 3 - Move through the four steps (Priority: P2)

The shopper progresses through the four steps via the accordion: expanding a step,
collapsing others, reading the "N selected" count on the open step, and using the
"Next: …" button to advance.

**Why this priority**: Structures the flow, but the underlying selection mechanics
(US1/US2) can be exercised on Step 1 alone.

**Independent Test**: On load only Step 1 is open; open another step and confirm the
previously open one collapses; confirm the open step shows an up-chevron and an
accurate "N selected" count; confirm "Next" opens the following step.

**Acceptance Scenarios**:

1. **Given** the app on load, **When** it renders, **Then** Step 1 is expanded and
   Steps 2–4 are collapsed (each showing a down-chevron).
2. **Given** an expanded step, **When** the shopper clicks a collapsed step's header,
   **Then** that step expands and the previously expanded step collapses.
3. **Given** a step with two distinct products chosen, **When** it is the open step,
   **Then** its header shows "2 selected" with an up-chevron.
4. **Given** the expanded step, **When** the shopper clicks "Next: …", **Then** the
   next step becomes the expanded step.

### User Story 4 - Adjust quantities from the review panel (Priority: P2)

The review-panel lines have their own quantity steppers. Editing a line updates the
same underlying quantity, so the matching product card, the step counter, and the
total all stay in sync.

**Why this priority**: Important for a coherent experience, but secondary to being
able to build the system at all.

**Independent Test**: Change a line's quantity in the review panel and confirm the
corresponding product card's stepper and the total both reflect the change.

**Acceptance Scenarios**:

1. **Given** a product at quantity 2 shown both as a card and a review line, **When**
   the shopper changes the review line to 3, **Then** the card's stepper shows 3 and
   the total updates.
2. **Given** a review line at quantity 1, **When** the shopper decreases it to 0,
   **Then** the line disappears and the corresponding card returns to unselected.

### User Story 5 - Save the system and return to it later (Priority: P2)

The shopper clicks "Save my system for later"; on a later reload or return visit, the
full configuration is restored exactly.

**Why this priority**: A distinct, explicitly required capability, independent of the
building mechanics.

**Independent Test**: Configure a non-trivial system, save, reload the page, and
confirm every product, variant, quantity, and the total are identical.

**Acceptance Scenarios**:

1. **Given** a configured system, **When** the shopper saves and then reloads, **Then**
   the restored configuration matches what was saved (same products, variants,
   quantities, and total).
2. **Given** no saved configuration, **When** the app loads, **Then** it shows the
   default seeded configuration that matches the design.

### User Story 6 - Checkout placeholder (Priority: P3)

Clicking "Checkout" acknowledges the action with a placeholder or simple confirmation.

**Why this priority**: Out of scope for real fulfillment; only a stub is required.

**Acceptance Scenarios**:

1. **Given** any configuration, **When** the shopper clicks "Checkout", **Then** a
   placeholder confirmation is shown and no navigation to a real checkout occurs.

## Requirements *(mandatory)*

### Functional Requirements

**Data & seeding**

- **FR-001**: The application MUST render all products, categories, badges, variants,
  descriptions, prices, and steps from a structured data source (JSON); no per-product
  markup may be hardcoded.
- **FR-002**: On first load with no saved configuration, the application MUST display a
  seeded default configuration that matches the design, including the review panel's
  pre-populated sensors, accessory, and plan.

**Product cards**

- **FR-003**: Each product card MUST render only the elements present for that product:
  optional discount badge, image, title, short description, "Learn More" link, optional
  variant selector, quantity stepper, and pricing (struck-through compare-at price plus
  active price).
- **FR-004**: A product card with total quantity > 0 MUST display its selected
  (highlighted) state; at quantity 0 it MUST display its unselected state.
- **FR-005**: A quantity stepper MUST NOT allow quantity below 0, and the decrement
  control MUST be disabled (not merely inert) at quantity 0.

**Variants**

- **FR-006**: For products with variants, the application MUST track an independent
  quantity per variant.
- **FR-007**: The card's stepper MUST be bound to the currently selected variant —
  reading and editing that variant's count only.
- **FR-008**: Selecting a variant chip MUST make it the active variant without altering
  any other variant's quantity.
- **FR-009**: Products without variants MUST show no variant selector; their single
  stepper controls the product's quantity.

**Review panel**

- **FR-010**: The review panel MUST list every selected item (each variant with
  quantity > 0 as its own line) grouped under the category subheadings Cameras, Sensors,
  Accessories, and Plan.
- **FR-011**: Each review line MUST show a thumbnail, name, its own quantity stepper,
  and pricing.
- **FR-012**: The review panel MUST show a shipping row, a satisfaction-guarantee badge,
  a financing line, a total (with the pre-discount amount struck through), a savings
  callout, a Checkout button, and a "Save my system for later" link.
- **FR-013**: The total MUST recalculate immediately whenever any quantity changes, and
  the savings callout MUST reflect the difference between the pre-discount and active
  totals.

**Accordion & counters**

- **FR-014**: Each step header MUST show a "STEP X OF 4" label, an icon, the step title,
  and a right-side state indicator: the open step shows an "N selected" count (distinct
  products with quantity > 0 in that step) with an up-chevron; collapsed steps show a
  down-chevron.
- **FR-015**: On load, Step 1 MUST be expanded and the other steps collapsed.
- **FR-016**: Expanding one step MUST collapse the previously expanded step (one open at
  a time), and the expanded step MUST end with a "Next: …" button that expands the
  following step.

**Synchronization**

- **FR-017**: Any quantity or variant edit MUST be reflected consistently across every
  affected view (product card stepper, review-panel line, step "N selected" counter,
  and total) with no divergence between duplicated controls.

**Persistence**

- **FR-018**: "Save my system for later" MUST persist the full configuration using
  client-side storage.
- **FR-019**: On load, a previously saved configuration MUST be restored exactly
  (products, variants, quantities), taking precedence over the seeded default.

**Checkout**

- **FR-020**: "Checkout" MUST present a placeholder/confirmation only, with no real
  checkout navigation or payment.

**Presentation**

- **FR-021**: On desktop, the layout MUST match the design in layout, spacing,
  typography, color, corner radii, and element states (selected/unselected cards,
  active/inactive chips, disabled steppers).
- **FR-022**: The layout MUST remain usable and visually coherent at smaller viewports
  down to phone width (single-column stacking is acceptable).

### Key Entities

- **Step**: One of the four builder sections. Has an index, title, icon, and an ordered
  list of products. Derives an "N selected" count and open/closed state.
- **Product**: A catalog item. Has id, category (Cameras/Sensors/Accessories/Plan),
  title, description, optional badge, optional "Learn More" target, pricing
  (compare-at + active), an optional list of variants, and a flag for whether it exposes
  an add-control in the current view.
- **Variant**: A color option of a product. Has id, label, swatch/thumbnail, and its own
  quantity. A product without variants behaves as a single implicit variant.
- **Configuration**: The shopper's current selections — the set of (product, variant)
  quantities plus the active-variant choice per product. The single source of truth from
  which cards, counters, review lines, and totals are derived, and the unit that is saved
  and restored.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A quantity or variant change is reflected in the review panel and total
  within one interaction (no manual refresh) — every affected view stays consistent.
- **SC-002**: A first-time load with no saved data is visually indistinguishable from
  the design's seeded state (same items, quantities, and total).
- **SC-003**: In the Red ×2 → switch to Blue scenario, the stepper reads 0 for Blue and
  the review panel still shows Red ×2 — 100% of the time.
- **SC-004**: After save → reload, the restored configuration matches the saved one for
  every product, variant, and quantity.
- **SC-005**: The app builds and runs from a clean clone using only the documented
  install + start steps.
- **SC-006**: The layout remains usable with no horizontal overflow from desktop width
  down to 360px.

## Edge Cases

- Decrementing a variant/product to 0 removes its review line and unselects its card.
- A product with several variants at quantity > 0 yields one review line per such
  variant, and counts as a single "selected" product for the step counter.
- Pre-populated review items that have no add-control in this view still appear and
  still contribute to the total.
- A corrupt or unreadable saved configuration falls back to the seeded default rather
  than failing to load.
- Very small viewports: columns stack (builder above review, or an accessible ordering)
  without clipping controls.

## Assumptions

- **Prototype in React** with client-side persistence (localStorage) is a given from
  the take-home brief; a backend to serve the JSON is a bonus, not required.
- The exact catalogs for Steps 2–4 are inferred from the review panel and the visible
  design and seeded as JSON; they can be tuned without code changes. Seeded items
  include (from the design): Cameras — Wyze Cam v4, Wyze Cam Pan v3, Wyze Cam Floodlight
  v2, Wyze Duo Cam Doorbell, Wyze Battery Cam Pro; Sensors — Wyze Sense Motion Sensor,
  Wyze Sense Hub (Required, free); Accessories — Wyze MicroSD Card (256GB); Plan — Cam
  Unlimited.
- "Save my system for later" saves immediately on click (no separate account/login).
- Prices, discounts, and the savings figure come from the data source; the design's
  values are used as the seed.
- The "Learn More" link is a placeholder target in this prototype.

## Out of Scope

- Real checkout, payment, cart persistence to a server, or order creation.
- User accounts, authentication, or multi-device sync.
- Inventory, taxes/shipping calculation beyond the displayed static values.
- Selected-chip highlight styling for variants (explicitly deferred by the brief);
  selection-and-quantity behavior is what matters.

## Review & Acceptance Checklist

- [x] No implementation details leak into functional requirements (framework named only
      as a given constraint in Assumptions)
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] All user stories have acceptance scenarios
- [x] Edge cases identified
- [x] Scope is clearly bounded
