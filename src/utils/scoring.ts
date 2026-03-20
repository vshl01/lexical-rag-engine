import { Document } from "../types/index.js";
import { tokenize, countTokenHits } from "./tokenizer.js";

export function calculateScore(
  doc: Document,
  query: string,
  queryTokens: string[],
): number {
  const titleTokens = tokenize(doc.title);
  const contentTokens = tokenize(doc.content);

  const titleHits = countTokenHits(titleTokens, queryTokens);
  const contentHits = countTokenHits(contentTokens, queryTokens);

  let score = 3 * titleHits + contentHits;

  const lowerQuery = query.toLowerCase();
  const lowerTitle = doc.title.toLowerCase();
  const lowerContent = doc.content.toLowerCase();

  if (lowerTitle.includes(lowerQuery)) score += 2;
  if (lowerContent.includes(lowerQuery)) score += 5;

  return score;
}

export function extractSnippet(content: string, queryTokens: string[]): string {
  const segments: string[] = [];
  let current = "";

  for (let i = 0; i < content.length; i++) {
    current += content[i];
    if (
      content[i] === "\n" ||
      (content[i] === "." &&
        i + 1 < content.length &&
        content[i + 1] === " ") ||
      (content[i] === "!" &&
        i + 1 < content.length &&
        content[i + 1] === " ") ||
      (content[i] === "?" && i + 1 < content.length && content[i + 1] === " ")
    ) {
      segments.push(current);
      current = "";
      if (content[i] !== "\n" && i + 1 < content.length) {
        i++; // skip the space after sentence boundary
      }
    }
  }
  if (current) segments.push(current);

  for (const segment of segments) {
    const segmentTokens = tokenize(segment);
    for (const qt of queryTokens) {
      if (segmentTokens.includes(qt)) {
        let snippet = segment.trim();
        if (snippet.length > 160) snippet = snippet.substring(0, 160);
        return snippet;
      }
    }
  }

  let snippet = content.trim();
  if (snippet.length > 160) snippet = snippet.substring(0, 160);
  return snippet;
}
