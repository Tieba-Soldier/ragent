import assert from "node:assert/strict";
import test from "node:test";

import { isRowEnter } from "./keyboard.ts";

test("Enter activates a session row only when the row has focus", () => {
  const row = {};
  const childButton = {};

  assert.equal(isRowEnter({ key: "Enter", target: row, currentTarget: row }), true);
  assert.equal(isRowEnter({ key: "Enter", target: childButton, currentTarget: row }), false);
  assert.equal(isRowEnter({ key: " ", target: row, currentTarget: row }), false);
});
