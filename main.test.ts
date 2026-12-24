import assert from "node:assert/strict";
import test from "node:test";
import { TEXT } from "./main.ts";

test("entry length is within 1-1000 characters", () => {
  assert.ok(TEXT.length >= 1, `too short: ${TEXT.length}`);
  assert.ok(TEXT.length <= 1000, `too long: ${TEXT.length}`);
});

test("entry covers grams, dilution, maceration and patch test", () => {
  const lower = TEXT.toLowerCase();
  for (const term of ["grams", "dilution", "maceration", "patch test"]) {
    assert.ok(lower.includes(term), `missing: ${term}`);
  }
});

test("entry has top, heart and base notes", () => {
  for (const term of ["Top:", "Heart:", "Base:"]) {
    assert.ok(TEXT.includes(term), `missing: ${term}`);
  }
});
