import { catalog } from "@/lib/catalog";
import { ReviewLine as ReviewLineType } from "@/types/catalog";
import { useConfigStore } from "@/state/store";
import { Price } from "@/components/ui/Price";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

export function ReviewLine({ line }: { line: ReviewLineType }) {
  const increment = useConfigStore((s) => s.increment);
  const decrement = useConfigStore((s) => s.decrement);

  // Subscriptions and required items are shown but not editable here.
  const editable = line.selectable && !line.priceSuffix;

  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-panel-border bg-white">
        <ProductThumb src={line.image} alt={line.name} className="h-8 w-8" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">
          {line.name}
          {line.variantLabel && <span className="text-muted"> · {line.variantLabel}</span>}
        </p>
      </div>

      {editable ? (
        <QuantityStepper
          value={line.quantity}
          onIncrement={() => increment(line.productId, line.variantId)}
          onDecrement={() => decrement(line.productId, line.variantId)}
          size="sm"
          label={`${line.name} quantity`}
        />
      ) : (
        <span className="text-xs font-medium text-muted">×{line.quantity}</span>
      )}

      <div className="w-20 shrink-0 text-right">
        <Price
          priceCents={line.unitPriceCents}
          compareAtCents={line.compareAtCents}
          suffix={line.priceSuffix}
          currency={catalog.currency}
        />
      </div>
    </div>
  );
}
