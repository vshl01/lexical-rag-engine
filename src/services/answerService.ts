import { Citation, AnswerResponse, SearchResult } from "../types/index.js";

export class AnswerService {
  generateAnswer(results: SearchResult[]): AnswerResponse {
    if (results.length === 0) {
      return {
        answer: "No relevant context found.",
        citations: [],
      };
    }

    const citations: Citation[] = results.map((r, i) => ({
      rank: i + 1,
      documentId: r.documentId,
      score: r.score,
      snippet: r.snippet,
    }));

    let answer = "Relevant context:\n";
    for (let i = 0; i < citations.length; i++) {
      answer += `[${i + 1}] ${citations[i].snippet}\n`;
    }
    answer = answer.trimEnd();

    return { answer, citations };
  }
}
