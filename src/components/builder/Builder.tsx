import { useState } from "react";
import { catalog } from "@/lib/catalog";
import { Step } from "./Step";

export function Builder() {
  const steps = catalog.steps;
  // Step 1 is open on load; "" means all collapsed.
  const [openStepId, setOpenStepId] = useState<string>(steps[0]?.id ?? "");

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, i) => {
        const isOpen = step.id === openStepId;
        const next = steps[i + 1];
        return (
          <Step
            key={step.id}
            step={step}
            isOpen={isOpen}
            nextTitle={next?.title}
            onToggle={() => setOpenStepId(isOpen ? "" : step.id)}
            onNext={() => next && setOpenStepId(next.id)}
          />
        );
      })}
    </div>
  );
}
