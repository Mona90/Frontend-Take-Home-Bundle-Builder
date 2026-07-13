import { cn } from "@/lib/cn";
import { formatCents } from "@/lib/money";

interface PriceProps {
  priceCents: number;
  compareAtCents?: number;
  suffix?: string;
  currency?: string;
  className?: string;
  activeClassName?: string;
  size?: "sm" | "md";
}

/** Struck-through compare-at price (when higher) followed by the active price. */
export function Price({
  priceCents,
  compareAtCents,
  suffix,
  currency = "USD",
  className,
  activeClassName,
  size = "sm",
}: PriceProps) {
  const showCompare = compareAtCents != null && compareAtCents > priceCents;
  const active =
    priceCents === 0 ? "FREE" : `${formatCents(priceCents, currency)}${suffix ?? ""}`;

  return (
    <span className={cn("inline-flex items-baseline gap-1.5", className)}>
      {showCompare && (
        <span className={cn("text-strike line-through", size === "sm" ? "text-xs" : "text-sm")}>
          {formatCents(compareAtCents!, currency)}
        </span>
      )}
      <span
        className={cn(
          "font-semibold",
          size === "sm" ? "text-sm" : "text-base",
          priceCents === 0 ? "text-success" : "text-ink",
          activeClassName
        )}
      >
        {active}
      </span>
    </span>
  );
}
