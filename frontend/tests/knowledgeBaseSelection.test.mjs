import assert from "node:assert/strict";
import test from "node:test";

import {
  areAllAvailableSelected,
  selectAllAvailable
} from "../src/pages/admin/intent-tree/knowledgeBaseSelection.ts";

test("select all retains unlisted collections and adds missing available ones", () => {
  const selected = ["legacy", "available-a"];
  const available = ["available-a", "available-b"];

  assert.equal(areAllAvailableSelected(selected, available), false);
  assert.deepEqual(selectAllAvailable(selected, available), [
    "legacy",
    "available-a",
    "available-b"
  ]);
  assert.deepEqual(selected, ["legacy", "available-a"]);
  assert.equal(areAllAvailableSelected(selectAllAvailable(selected, available), available), true);
});
