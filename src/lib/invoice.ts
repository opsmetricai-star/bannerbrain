/** Deterministic checks and export for invoices extracted by AI. */
export type Line = { description: string; quantity: number; unitPrice: number; amount: number };
export type Invoice = { vendor: string; invoiceNumber: string; issueDate: string; dueDate: string; currency: string; lines: Line[]; subtotal: number; tax: number; total: number };

const cents = (n: number) => Math.round(n * 100);

export function validateInvoice(i: Invoice): string[] {
  const issues: string[] = [];
  if (!i.vendor.trim()) issues.push("Vendor name is missing.");
  if (!i.invoiceNumber.trim()) issues.push("Invoice number is missing.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(i.issueDate)) issues.push("Issue date is missing or not in YYYY-MM-DD format.");
  if (i.dueDate && i.issueDate && i.dueDate < i.issueDate) issues.push("Due date is earlier than the issue date.");
  i.lines.forEach((l, n) => { if (Math.abs(cents(l.quantity * l.unitPrice) - cents(l.amount)) > 1) issues.push(`Line ${n + 1}: quantity times unit price does not equal the line amount.`); });
  const sum = i.lines.reduce((s, l) => s + cents(l.amount), 0);
  if (i.lines.length && Math.abs(sum - cents(i.subtotal)) > 1) issues.push(`Line items add up to ${(sum / 100).toFixed(2)}, but the subtotal reads ${i.subtotal.toFixed(2)}.`);
  if (Math.abs(cents(i.subtotal) + cents(i.tax) - cents(i.total)) > 1) issues.push("Subtotal plus tax does not equal the total.");
  return issues;
}

/** Quotes every cell and neutralizes spreadsheet formulas. */
const cell = (v: string | number) => { const s = String(v); return `"${(typeof v === "string" && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };

export function invoicesToCsv(list: Invoice[]) {
  const rows: (string | number)[][] = [["vendor", "invoice_number", "issue_date", "due_date", "currency", "description", "quantity", "unit_price", "line_amount", "subtotal", "tax", "total"]];
  for (const i of list) for (const l of i.lines.length ? i.lines : [{ description: "", quantity: 0, unitPrice: 0, amount: 0 }]) rows.push([i.vendor, i.invoiceNumber, i.issueDate, i.dueDate, i.currency, l.description, l.quantity, l.unitPrice, l.amount, i.subtotal, i.tax, i.total]);
  return rows.map((r) => r.map(cell).join(",")).join("\r\n");
}
