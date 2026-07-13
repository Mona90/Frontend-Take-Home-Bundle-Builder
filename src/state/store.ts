import { create } from "zustand";
import { Configuration, ProductConfig } from "@/types/catalog";
import { buildSeedConfig, getVariantIds, productById } from "@/lib/catalog";
import { loadInitialConfig, saveConfig } from "@/state/persistence";

interface StoreState {
  config: Configuration;
  setActiveVariant: (productId: string, variantId: string) => void;
  setQuantity: (productId: string, variantId: string, qty: number) => void;
  increment: (productId: string, variantId: string) => void;
  decrement: (productId: string, variantId: string) => void;
  saveForLater: () => void;
  resetToSeed: () => void;
}

/** Immutably replace one product's config entry. No-op if the product is unknown. */
function withEntry(
  config: Configuration,
  productId: string,
  update: (entry: ProductConfig) => ProductConfig
): Configuration {
  const entry = config.entries[productId];
  if (!entry) return config;
  return {
    entries: { ...config.entries, [productId]: update(entry) },
  };
}

export const useConfigStore = create<StoreState>((set, get) => ({
  config: loadInitialConfig(),

  setActiveVariant: (productId, variantId) =>
    set((state) => {
      const product = productById[productId];
      if (!product || !getVariantIds(product).includes(variantId)) return state;
      return {
        config: withEntry(state.config, productId, (entry) => ({
          ...entry,
          activeVariantId: variantId,
        })),
      };
    }),

  setQuantity: (productId, variantId, qty) =>
    set((state) => {
      const product = productById[productId];
      if (!product || !getVariantIds(product).includes(variantId)) return state;
      const next = Math.max(0, Math.trunc(qty));
      return {
        config: withEntry(state.config, productId, (entry) => ({
          ...entry,
          quantities: { ...entry.quantities, [variantId]: next },
        })),
      };
    }),

  increment: (productId, variantId) => {
    const current = get().config.entries[productId]?.quantities[variantId] ?? 0;
    get().setQuantity(productId, variantId, current + 1);
  },

  decrement: (productId, variantId) => {
    const current = get().config.entries[productId]?.quantities[variantId] ?? 0;
    get().setQuantity(productId, variantId, current - 1);
  },

  saveForLater: () => saveConfig(get().config),

  resetToSeed: () => set({ config: buildSeedConfig() }),
}));
