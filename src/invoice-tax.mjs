export function calculateInvoiceTotal(subtotal, taxRatePercent) {
  return Math.round(subtotal * (1 + taxRatePercent / 100)) + 1;
}
