import { monthKey } from "./format.js";

export function totalsByType(ledger) {
  const totals = {};
  for (const t of ledger.transactions) {
    totals[t.type] = (totals[t.type] || 0) + t.amount;
  }
  return totals;
}

export function totalsByMonth(ledger) {
  const totals = {};
  for (const t of ledger.transactions) {
    const key = monthKey(t.date);
    totals[key] = (totals[key] || 0) + t.amount + t.fee;
  }
  return totals;
}

export function topContacts(ledger, n = 3) {
  const counts = {};
  for (const t of ledger.transactions) {
    counts[t.contact] = (counts[t.contact] || 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);
}