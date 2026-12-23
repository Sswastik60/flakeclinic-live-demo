import test from "node:test";
import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import { FileCache } from "../src/cache-store.mjs";

test("concurrent cache sessions preserve their own user values", async () => {
  const sessionA = new FileCache();
  const sessionB = new FileCache();

  const taskA = (async () => {
    sessionA.set("user", "alice");
    await new Promise((resolve) => setTimeout(resolve, randomInt(0, 45)));
    return sessionA.get("user");
  })();

  const taskB = (async () => {
    await new Promise((resolve) => setTimeout(resolve, randomInt(0, 25)));
    sessionB.set("user", "bob");
    return sessionB.get("user");
  })();

  const [valueA, valueB] = await Promise.all([taskA, taskB]);
  assert.equal(valueA, "alice");
  assert.equal(valueB, "bob");
});
