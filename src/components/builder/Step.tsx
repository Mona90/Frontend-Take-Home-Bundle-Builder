import { cn } from "@/lib/cn";
import { Step as StepType } from "@/types/catalog";
import { ProductCard } from "./ProductCard";
import { StepHeader } from "./StepHeader";

interface StepProps {
  step: StepType;
  isOpen: boolean;
  nextTitle?: string;
  onToggle: () => void;
  onNext: () => void;
}

export function Step({ step, isOpen, nextTitle, onToggle, onNext }: StepProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-card border bg-white transition-shadow",
        isOpen ? "border-panel-border shadow-card" : "border-panel-border"
      )}
    >
      <StepHeader step={step} isOpen={isOpen} onToggle={onToggle} />

      {isOpen && (
        <div className="px-4 pb-4">
          <div className="grid grid-cols-1 gap-3 xs:grid-cols-2">
            {step.productIds.map((pid) => (
              <ProductCard key={pid} productId={pid} />
            ))}
          </div>

          {nextTitle && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={onNext}
                className="rounded-full border border-brand-200 bg-brand-50 px-5 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
              >
                Next: {nextTitle}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
