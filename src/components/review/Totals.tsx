import { useState } from "react";
import { catalog } from "@/lib/catalog";
import { formatCents } from "@/lib/money";
import { cn } from "@/lib/cn";
import { useConfigStore } from "@/state/store";
import {
  compareAtTotalCents,
  savingsCents,
  subtotalCents,
  totalCents,
} from "@/state/selectors";
import { ShieldCheckIcon, TruckIcon } from "@/components/ui/icons";

export function Totals() {
  const config = useConfigStore((s) => s.config);
  const saveForLater = useConfigStore((s) => s.saveForLater);
  const [saved, setSaved] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = subtotalCents(config);
  const compareAt = compareAtTotalCents(config);
  const savings = savingsCents(config);
  const total = totalCents(config);
  const financing = Math.max(1, Math.round(total / 1200)); // ~12 monthly payments, dollars
  const c = catalog.currency;

  const handleSave = () => {
    saveForLater();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mt-4 space-y-3">
      {/* Shipping */}
      <div className="flex items-center justify-between border-t border-panel-border pt-3 text-sm">
        <span className="flex items-center gap-2 text-muted">
          <TruckIcon width={18} height={18} /> Fast Shipping
        </span>
        <span className="font-semibold text-success">FREE</span>
      </div>

      {/* Guarantee + financing */}
      <div className="flex items-center gap-3 rounded-xl bg-white/70 p-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
          <ShieldCheckIcon width={20} height={20} />
        </span>
        <div className="text-xs leading-snug text-muted">
          <p className="font-semibold text-ink">30-day hassle-free returns</p>
          <p>
            Not totally in love with your system? Return it within 30 days for a full refund.
          </p>
        </div>
      </div>

      <p className="text-xs text-muted">
        As low as <span className="font-semibold text-ink">{formatCents(financing * 100, c)}/mo</span>{" "}
        with financing.
      </p>

      {/* Total */}
      <div className="flex items-end justify-between border-t border-panel-border pt-3">
        <span className="text-sm font-semibold text-ink">Total</span>
        <span className="flex items-baseline gap-2">
          {compareAt > subtotal && (
            <span className="text-sm text-strike line-through">{formatCents(compareAt, c)}</span>
          )}
          <span className="text-2xl font-bold text-brand-600">{formatCents(total, c)}</span>
        </span>
      </div>

      {savings > 0 && (
        <div className="rounded-lg bg-brand-50 px-3 py-2 text-center text-xs font-medium text-brand-700">
          Congrats! You're saving {formatCents(savings, c)} on your security bundle!
        </div>
      )}

      <button
        type="button"
        onClick={() => setCheckedOut(true)}
        className="w-full rounded-full bg-brand-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
      >
        Checkout
      </button>

      {checkedOut && (
        <p className="text-center text-xs text-success" role="status">
          ✓ This is a prototype — your system is ready to check out.
        </p>
      )}

      <button
        type="button"
        onClick={handleSave}
        className={cn(
          "w-full text-center text-xs font-medium underline-offset-2 hover:underline",
          saved ? "text-success" : "text-muted"
        )}
      >
        {saved ? "✓ Saved — we'll keep it for later" : "Save my system for later"}
      </button>
    </div>
  );
}
