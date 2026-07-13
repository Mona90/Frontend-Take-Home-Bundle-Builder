// All money is handled as integer cents to avoid floating-point drift; format only
// at the edges (render).

export function formatCents(cents: number, currency = "USD", locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(cents / 100);
}

/** Sum a list of (unit cents × quantity) with no float rounding. */
export function lineTotalCents(unitCents: number, quantity: number): number {
  return unitCents * quantity;
}
