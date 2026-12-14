import { calculateFee } from "./fees.js";

export function addTransaction(ledger, tx) {
  const fee = calculateFee(tx.amount, tx.type);
  const newTx = {
    id: String(Date.now()),
    date: tx.date || new Date().toISOString(),
    fee,
    ...tx,
  };
  ledger.transactions.push(newTx);
  ledger.balance += tx.type === "receive" ? tx.amount : -tx.amount - fee;
  return newTx;
}

export function listTransactions(ledger) {
  return [...ledger.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function filterByType(ledger, type) {
  return ledger.transactions.filter((t) => t.type == type);
}

export function getByContact(ledger, contact) {
  return ledger.transactions.filter(
    (t) => t.contact && t.contact.toLowerCase() === contact.toLowerCase()
  );
}