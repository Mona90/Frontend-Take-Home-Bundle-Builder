import { useConfigStore } from "@/state/store";
import { groupedReviewLines } from "@/state/selectors";
import { ReviewGroup } from "./ReviewGroup";
import { Totals } from "./Totals";

export function ReviewPanel() {
  const config = useConfigStore((s) => s.config);
  const groups = groupedReviewLines(config);

  return (
    <aside className="rounded-2xl bg-panel p-5 shadow-panel">
      <h2 className="text-lg font-semibold text-ink">Your security system</h2>
      <p className="mt-1 text-xs leading-snug text-muted">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      <div className="mt-4 space-y-3">
        {groups.length > 0 ? (
          groups.map((group) => <ReviewGroup key={group.category} group={group} />)
        ) : (
          <p className="rounded-lg bg-white/70 px-3 py-6 text-center text-sm text-muted">
            Your system is empty. Add products to get started.
          </p>
        )}
      </div>

      <Totals />
    </aside>
  );
}
