import { beforeEach, describe, expect, test } from "vitest";
import { useConfigStore } from "@/state/store";
import { activeVariantQty, reviewLines } from "@/state/selectors";

const V4 = "wyze-cam-v4"; // variants: black, white, gray

beforeEach(() => {
  localStorage.clear();
  useConfigStore.getState().resetToSeed();
});

describe("variant-level quantities (US2)", () => {
  test("each variant tracks its own quantity; stepper binds to the active variant", () => {
    const s = useConfigStore.getState();

    s.setActiveVariant(V4, "black");
    s.setQuantity(V4, "black", 2);
    expect(activeVariantQty(useConfigStore.getState().config, V4)).toBe(2);

    // Switch to another variant: the card stepper now reads that variant's count (0).
    s.setActiveVariant(V4, "white");
    expect(activeVariantQty(useConfigStore.getState().config, V4)).toBe(0);

    // The 2 black are untouched and still appear in the review panel.
    const black = reviewLines(useConfigStore.getState().config).find(
      (l) => l.productId === V4 && l.variantId === "black"
    );
    expect(black?.quantity).toBe(2);
  });

  test("two variants above zero render as two separate review lines", () => {
    const s = useConfigStore.getState();
    s.setQuantity(V4, "black", 2);
    s.setQuantity(V4, "white", 1);

    const v4Lines = reviewLines(useConfigStore.getState().config).filter(
      (l) => l.productId === V4
    );
    expect(v4Lines).toHaveLength(2);
    expect(v4Lines.map((l) => l.variantId).sort()).toEqual(["black", "white"]);
  });

  test("quantity never goes below zero", () => {
    const s = useConfigStore.getState();
    s.setQuantity(V4, "gray", 0);
    s.decrement(V4, "gray");
    expect(useConfigStore.getState().config.entries[V4].quantities.gray).toBe(0);
  });
});
