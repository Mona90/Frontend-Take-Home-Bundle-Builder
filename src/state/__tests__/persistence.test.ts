import { beforeEach, describe, expect, test } from "vitest";
import { buildSeedConfig } from "@/lib/catalog";
import { loadConfig, saveConfig } from "@/state/persistence";

const KEY = "bundle-builder:v1";

beforeEach(() => localStorage.clear());

describe("persistence (US5)", () => {
  test("save → load round-trips the exact configuration", () => {
    const cfg = buildSeedConfig();
    cfg.entries["wyze-cam-v4"].quantities.white = 3;
    saveConfig(cfg);
    expect(loadConfig()).toEqual(cfg);
  });

  test("returns null for a corrupt blob (caller falls back to seed)", () => {
    localStorage.setItem(KEY, "{ not valid json");
    expect(loadConfig()).toBeNull();
  });

  test("returns null for a stale config referencing an unknown product", () => {
    localStorage.setItem(
      KEY,
      JSON.stringify({ entries: { "ghost-product": { activeVariantId: "x", quantities: {} } } })
    );
    expect(loadConfig()).toBeNull();
  });
});
