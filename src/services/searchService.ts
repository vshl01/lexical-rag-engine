import { Document, SearchResult } from "../types/index.js";
import { deduplicateTokens, tokenize } from "../utils/tokenizer.js";
import { calculateScore, extractSnippet } from "../utils/scoring.js";

export class SearchService {
  searchDocuments(
    documents: Document[],
    query: string,
    topK: number,
    tag?: string,
  ): SearchResult[] | null {
    const queryTokens = deduplicateTokens(tokenize(query));

    if (queryTokens.length === 0) {
      return null;
    }

    const results: SearchResult[] = [];

    for (const doc of documents) {
      if (tag !== undefined && !doc.tags.includes(tag)) continue;

      const score = calculateScore(doc, query, queryTokens);
      if (score === 0) continue;

      results.push({
        documentId: doc.id,
        title: doc.title,
        version: doc.version,
        score,
        snippet: extractSnippet(doc.content, queryTokens),
        createdAt: doc.createdAt,
      });
    }

    results.sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score;
      if (a.createdAt !== b.createdAt) {
        return a.createdAt < b.createdAt ? -1 : 1;
      }
      const idA = parseInt(a.documentId, 10);
      const idB = parseInt(b.documentId, 10);
      if (!isNaN(idA) && !isNaN(idB)) {
        return idA - idB;
      }
      return a.documentId < b.documentId ? -1 : 1;
    });

    return results.slice(0, topK);
  }
}
