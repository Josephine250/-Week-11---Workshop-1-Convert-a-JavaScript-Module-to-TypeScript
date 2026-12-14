export function formatMoney(amount) {
  return amount.toLocaleString("en-US") + " RWF";
}

export function formatDate(date) {
  // date is sometimes a Date, sometimes a string
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().slice(0, 10);
}

export function monthKey(date) {
  return formatDate(date).slice(0, 7); // "2026-12"
}