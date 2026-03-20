export function tokenize(text: string): string[] {
  const lower = text.toLowerCase();
  return lower.match(/[a-z0-9]+/g) || [];
}

export function deduplicateTokens(tokens: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const token of tokens) {
    if (!seen.has(token)) {
      seen.add(token);
      result.push(token);
    }
  }
  return result;
}

export function countTokenHits(
  tokens: string[],
  queryTokens: string[],
): number {
  const tokenSet = new Set(tokens);
  let count = 0;
  for (const qt of queryTokens) {
    if (tokenSet.has(qt)) count++;
  }
  return count;
}
