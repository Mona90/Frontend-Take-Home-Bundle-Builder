import { cn } from "@/lib/cn";
import {
  getCompareAtCents,
  getUnitPriceCents,
  getVariantIds,
  productById,
} from "@/lib/catalog";
import { useConfigStore } from "@/state/store";
import { catalog } from "@/lib/catalog";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { VariantSelector } from "./VariantSelector";

export function ProductCard({ productId }: { productId: string }) {
  const product = productById[productId];
  const entry = useConfigStore((s) => s.config.entries[productId]);
  const setActiveVariant = useConfigStore((s) => s.setActiveVariant);
  const increment = useConfigStore((s) => s.increment);
  const decrement = useConfigStore((s) => s.decrement);

  if (!product) return null;

  const activeVariantId = entry?.activeVariantId ?? getVariantIds(product)[0];
  const activeQty = entry?.quantities[activeVariantId] ?? 0;
  const totalQty = entry
    ? Object.values(entry.quantities).reduce((a, b) => a + b, 0)
    : 0;
  const selected = totalQty > 0;

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-card bg-white p-3 transition-colors",
        selected ? "border-2 border-brand-500" : "border border-panel-border"
      )}
    >
      {product.badge && (
        <div className="absolute left-3 top-3 z-10">
          <Badge>{product.badge}</Badge>
        </div>
      )}

      <div className="flex h-24 items-center justify-center">
        <ProductThumb src={product.image} alt={product.title} className="h-full w-full" />
      </div>

      <h3 className="mt-2 text-sm font-semibold leading-tight text-ink">{product.title}</h3>
      {product.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted">
          {product.description}
          {product.learnMoreUrl && (
            <>
              {" "}
              <a
                href={product.learnMoreUrl}
                className="font-medium text-brand-600 hover:underline"
                onClick={(e) => e.preventDefault()}
              >
                Learn More
              </a>
            </>
          )}
        </p>
      )}

      {product.variants && product.variants.length > 0 && (
        <div className="mt-2">
          <VariantSelector
            product={product}
            activeVariantId={activeVariantId}
            onSelect={(variantId) => setActiveVariant(product.id, variantId)}
          />
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-2">
        {product.selectable ? (
          <QuantityStepper
            value={activeQty}
            onIncrement={() => increment(product.id, activeVariantId)}
            onDecrement={() => decrement(product.id, activeVariantId)}
            label={`${product.title} quantity`}
          />
        ) : (
          <span className="text-xs font-medium text-success">Included</span>
        )}
        <Price
          priceCents={getUnitPriceCents(product, activeVariantId)}
          compareAtCents={getCompareAtCents(product, activeVariantId)}
          suffix={product.priceSuffix}
          currency={catalog.currency}
        />
      </div>
    </article>
  );
}
