import assert from "node:assert/strict";
import test from "node:test";

import { loadIntentEditorData } from "./loadIntentEditorData.ts";

test("keeps the intent tree available when knowledge bases fail to load", async () => {
  const tree = [{ id: 1, intentCode: "ROOT" }];
  const result = await loadIntentEditorData(
    async () => tree,
    async () => {
      throw new Error("knowledge bases unavailable");
    }
  );

  assert.deepEqual(result, { tree, knowledgeBases: [], knowledgeBasesUnavailable: true });
});

test("loads both datasets when both requests succeed", async () => {
  const tree = [{ id: 1, intentCode: "ROOT" }];
  const knowledgeBases = [{ id: 2, name: "docs" }];
  assert.deepEqual(
    await loadIntentEditorData(
      async () => tree,
      async () => knowledgeBases
    ),
    { tree, knowledgeBases, knowledgeBasesUnavailable: false }
  );
});

test("still rejects when the intent tree fails to load", async () => {
  await assert.rejects(
    loadIntentEditorData(
      async () => {
        throw new Error("intent tree unavailable");
      },
      async () => []
    ),
    /intent tree unavailable/
  );
});
