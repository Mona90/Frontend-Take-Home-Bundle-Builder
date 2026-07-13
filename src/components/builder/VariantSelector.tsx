import { cn } from "@/lib/cn";
import { Product } from "@/types/catalog";

interface VariantSelectorProps {
  product: Product;
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

/** Row of color chips. Selecting one makes it the active variant (card stepper binds to it). */
export function VariantSelector({ product, activeVariantId, onSelect }: VariantSelectorProps) {
  if (!product.variants || product.variants.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Color">
      {product.variants.map((variant) => {
        const active = variant.id === activeVariantId;
        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={variant.label}
            onClick={() => onSelect(variant.id)}
            className={cn(
              "flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[11px] transition-colors",
              active
                ? "border-brand-500 text-ink"
                : "border-panel-border text-muted hover:border-slate-300"
            )}
          >
            <span
              className="h-3.5 w-3.5 rounded-full border border-black/10"
              style={{ backgroundColor: variant.swatch }}
            />
            <span>{variant.label}</span>
          </button>
        );
      })}
    </div>
  );
}
