# FlakeClinic Live Demo Target

A minimal, zero-dependency Node.js test repository used to demonstrate FlakeClinic's full 5-agent workflow end-to-end (no special environment variables required):

| Test suite | Failure mode | Expected outcome |
|---|---|---|
| `test/cache-store.test.mjs` | Shared cache file collision between two concurrent sessions | Flaky -> diagnosed, isolated paths, verified |
| `test/async-flush.test.mjs` | Unawaited async write raced against a fixed delay | Flaky -> diagnosed, awaited deterministically, verified |
| `test/invoice-tax.test.mjs` | Deterministic off-by-one tax bug (`119` vs `118`) | Quarantined (never auto-patched) |
| `test/pricing.test.mjs` | Clean unit test | Clean (passes 100%) |
