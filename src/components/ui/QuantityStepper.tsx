import { cn } from "@/lib/cn";
import { MinusIcon, PlusIcon } from "./icons";

interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  size?: "sm" | "md";
  label?: string;
}

/**
 * The single stepper used by both product cards and review-panel lines. Because
 * every instance writes to the same store entry, the two stay in sync by design.
 */
export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  size = "md",
  label = "Quantity",
}: QuantityStepperProps) {
  const atMin = value <= min;
  const btn = size === "sm" ? "h-6 w-6" : "h-8 w-8";
  const box = size === "sm" ? "min-w-6 text-xs" : "min-w-8 text-sm";

  return (
    <div
      className="inline-flex items-center rounded-full border border-panel-border bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={atMin}
        aria-label="Decrease quantity"
        className={cn(
          "flex items-center justify-center rounded-full text-brand-600 transition-colors",
          btn,
          atMin ? "cursor-not-allowed text-subtle" : "hover:bg-brand-50"
        )}
      >
        <MinusIcon width={size === "sm" ? 14 : 16} height={size === "sm" ? 14 : 16} />
      </button>
      <span className={cn("text-center font-semibold tabular-nums text-ink", box)}>{value}</span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label="Increase quantity"
        className={cn(
          "flex items-center justify-center rounded-full text-brand-600 transition-colors hover:bg-brand-50",
          btn
        )}
      >
        <PlusIcon width={size === "sm" ? 14 : 16} height={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}
