import assert from "node:assert/strict";
import test from "node:test";
import {
  addressSchema,
  blockHashSchema,
  txidSchema,
} from "./validation.js";

test("txids require exactly 64 hexadecimal characters", () => {
  assert.equal(txidSchema.safeParse("a".repeat(64)).success, true);
  assert.equal(txidSchema.safeParse("a".repeat(63)).success, false);
  assert.equal(txidSchema.safeParse(`${"a".repeat(63)}g`).success, false);
});

test("block hashes require exactly 64 hexadecimal characters", () => {
  assert.equal(blockHashSchema.safeParse("f".repeat(64)).success, true);
  assert.equal(blockHashSchema.safeParse("f".repeat(65)).success, false);
});

test("address inputs reject path characters", () => {
  assert.equal(addressSchema.safeParse("bc1qexampleaddress1234567890").success, true);
  assert.equal(addressSchema.safeParse("bc1q/example").success, false);
});
