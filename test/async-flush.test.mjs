import test from "node:test";
import assert from "node:assert/strict";
import { JobBuffer } from "../src/async-flush.mjs";

test("job buffer records pushed item once flushed", async () => {
  const buffer = new JobBuffer();
  buffer.push("job-1");
  await new Promise((resolve) => setTimeout(resolve, 35));
  assert.deepEqual(buffer.snapshot(), ["job-1"]);
});
