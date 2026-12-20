/** Shared formatters. Kept in one place so figures read consistently. */

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 1250 -> "₹1,250". Costs across the Lab are always whole rupees. */
export function formatInr(amount: number) {
  return inr.format(amount);
}

/** 90 -> "1h 30m"; 45 -> "45m"; 120 -> "2h". */
export function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

/** "2026-03-14" -> "14 March 2026". */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Compact display for large stat figures: 1200 -> "1.2K". */
export function formatCompact(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
