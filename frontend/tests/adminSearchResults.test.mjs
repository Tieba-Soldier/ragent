import assert from "node:assert/strict";
import test from "node:test";

import { settleSearchResults } from "../src/pages/admin/adminSearchResults.ts";

test("keeps successful search suggestions when the other search fails", async () => {
  const knowledgeBases = [{ id: 1 }];
  const documents = [{ id: 2 }];

  assert.deepEqual(
    await settleSearchResults(
      Promise.resolve(knowledgeBases),
      Promise.reject(new Error("documents unavailable"))
    ),
    { knowledgeBases, documents: [] }
  );
  assert.deepEqual(
    await settleSearchResults(
      Promise.reject(new Error("knowledge bases unavailable")),
      Promise.resolve(documents)
    ),
    { knowledgeBases: [], documents }
  );
});
