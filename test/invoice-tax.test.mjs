import test from "node:test";
import assert from "node:assert/strict";
import { calculateInvoiceTotal } from "../src/invoice-tax.mjs";

test("invoice total includes 18% tax", () => {
  assert.equal(calculateInvoiceTotal(100, 18), 118);
});
