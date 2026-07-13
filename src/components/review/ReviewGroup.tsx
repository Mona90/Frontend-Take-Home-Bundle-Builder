import { ReviewGroup as ReviewGroupType } from "@/state/selectors";
import { ReviewLine } from "./ReviewLine";

export function ReviewGroup({ group }: { group: ReviewGroupType }) {
  return (
    <div className="border-t border-panel-border/70 pt-2 first:border-t-0 first:pt-0">
      <p className="eyebrow mb-1">{group.label}</p>
      <div className="divide-y divide-panel-border/60">
        {group.lines.map((line) => (
          <ReviewLine key={`${line.productId}:${line.variantId}`} line={line} />
        ))}
      </div>
    </div>
  );
}
