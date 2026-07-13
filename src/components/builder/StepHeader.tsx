import { cn } from "@/lib/cn";
import { catalog } from "@/lib/catalog";
import { Step } from "@/types/catalog";
import { useConfigStore } from "@/state/store";
import { stepSelectedCount } from "@/state/selectors";
import { ChevronDown, ChevronUp, StepIcon } from "@/components/ui/icons";

interface StepHeaderProps {
  step: Step;
  isOpen: boolean;
  onToggle: () => void;
}

export function StepHeader({ step, isOpen, onToggle }: StepHeaderProps) {
  const count = useConfigStore((s) => stepSelectedCount(s.config, step.id));

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center gap-3 px-4 py-4 text-left"
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          isOpen ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
        )}
      >
        <StepIcon name={step.icon} width={18} height={18} />
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="eyebrow">
          Step {step.index} of {catalog.steps.length}
        </span>
        <span className="text-[15px] font-semibold leading-tight text-ink">{step.title}</span>
      </span>

      <span className="ml-auto flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-600">
        {count > 0 && <span>{count} selected</span>}
        {isOpen ? <ChevronUp width={18} height={18} /> : <ChevronDown width={18} height={18} />}
      </span>
    </button>
  );
}
