import { Configuration } from "@/types/catalog";
import { buildSeedConfig, isValidConfig } from "@/lib/catalog";

const STORAGE_KEY = "bundle-builder:v1";

/** Read + validate a saved configuration; returns null if absent, corrupt, or stale. */
export function loadConfig(): Configuration | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidConfig(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveConfig(config: Configuration): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Storage unavailable (private mode / quota). Non-fatal for a prototype.
  }
}

export function clearSavedConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Restore a saved configuration, falling back to the seeded default. */
export function loadInitialConfig(): Configuration {
  return loadConfig() ?? buildSeedConfig();
}
