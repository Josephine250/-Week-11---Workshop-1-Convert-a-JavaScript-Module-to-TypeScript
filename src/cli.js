import { fileURLToPath } from "node:url";
import { loadLedger, saveLedger } from "./storage.js";
import { addTransaction, listTransactions } from "./ledger.js";
import { totalsByType, totalsByMonth, topContacts } from "./summary.js";
import { formatMoney, formatDate } from "./format.js";

const FILE = fileURLToPath(new URL("../data/transactions.json", import.meta.url));

const [command, ...args] = process.argv.slice(2);
const ledger = await loadLedger(FILE);

if (command === "list") {
  for (const t of listTransactions(ledger)) {
    const who = t.contact || t.agentCode || t.phone || "-";
    console.log(
      `${formatDate(t.date)}  ${t.type.padEnd(8)} ${formatMoney(t.amount).padStart(14)}  fee ${t.fee}  ${who}`
    );
  }
  console.log(`Balance: ${formatMoney(ledger.balance)}`);
} else if (command === "summary") {
  console.log("By type:", totalsByType(ledger));
  console.log("By month:", totalsByMonth(ledger));
  console.log("Top contacts:", topContacts(ledger));
} else if (command === "add") {
  // usage: node src/cli.js add send 5000 Alice
  const [type, amount, who] = args;
  const tx = { type, amount, contact: who };
  const added = addTransaction(ledger, tx);
  await saveLedger(FILE, ledger);
  console.log("Added", added);
} else {
  console.log("Usage: node src/cli.js <list|summary|add> [type amount who]");
}