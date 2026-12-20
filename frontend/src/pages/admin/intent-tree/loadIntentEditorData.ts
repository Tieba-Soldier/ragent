import type { IntentNodeTree } from "@/services/intentTreeService";
import type { KnowledgeBase } from "@/services/knowledgeService";

export async function loadIntentEditorData(
  loadTree: () => Promise<IntentNodeTree[]>,
  loadKnowledgeBases: () => Promise<KnowledgeBase[]>
) {
  const [treeResult, knowledgeBaseResult] = await Promise.allSettled([
    loadTree(),
    loadKnowledgeBases()
  ]);
  if (treeResult.status === "rejected") throw treeResult.reason;

  return {
    tree: treeResult.value,
    knowledgeBases: knowledgeBaseResult.status === "fulfilled" ? knowledgeBaseResult.value : [],
    knowledgeBasesUnavailable: knowledgeBaseResult.status === "rejected"
  };
}
