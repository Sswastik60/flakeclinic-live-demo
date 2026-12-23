import test from "node:test";
import assert from "node:assert/strict";
import { applyDiscount } from "../src/pricing.mjs";

test("applies percentage discount cleanly", () => {
  assert.equal(applyDiscount(200, 10), 180);
});
