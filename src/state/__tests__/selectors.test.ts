import { describe, expect, test } from "vitest";
import { buildSeedConfig } from "@/lib/catalog";
import {
  compareAtTotalCents,
  savingsCents,
  stepSelectedCount,
  subtotalCents,
  totalCents,
} from "@/state/selectors";

describe("derived totals (US1, US4)", () => {
  const cfg = buildSeedConfig();

  test("subtotal excludes the /mo plan and sums one-time goods in cents", () => {
    // v4 black 2×2798 + pan black 2×4298 + motion 2×1999 + hub 1×0 + microsd 2×619
    expect(subtotalCents(cfg)).toBe(5596 + 8596 + 3998 + 0 + 1238);
  });

  test("compare-at total and savings are consistent", () => {
    const cmp = 7196 + 10996 + 5198 + 2999 + 1238;
    expect(compareAtTotalCents(cfg)).toBe(cmp);
    expect(savingsCents(cfg)).toBe(cmp - subtotalCents(cfg));
  });

  test("total equals subtotal when shipping is free", () => {
    expect(totalCents(cfg)).toBe(subtotalCents(cfg));
  });

  test("step 'N selected' counts distinct products with qty > 0", () => {
    // Seeded cameras step has v4 and pan-v3 selected → 2.
    expect(stepSelectedCount(cfg, "cameras")).toBe(2);
    expect(stepSelectedCount(cfg, "sensors")).toBe(2); // motion + required hub
  });
});
