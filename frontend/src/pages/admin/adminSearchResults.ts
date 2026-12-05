export async function settleSearchResults<KnowledgeBase, Document>(
  knowledgeBaseSearch: Promise<KnowledgeBase[]>,
  documentSearch: Promise<Document[]>
): Promise<{ knowledgeBases: KnowledgeBase[]; documents: Document[] }> {
  const [knowledgeBaseResult, documentResult] = await Promise.allSettled([
    knowledgeBaseSearch,
    documentSearch
  ]);

  return {
    knowledgeBases: knowledgeBaseResult.status === "fulfilled" ? knowledgeBaseResult.value : [],
    documents: documentResult.status === "fulfilled" ? documentResult.value : []
  };
}
