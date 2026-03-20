export function validateNonEmptyString(
  value: unknown,
  fieldName: string,
): string | null {
  if (typeof value !== "string" || !value || value.trim() === "") {
    return `${fieldName} is required and must be a non-empty string`;
  }
  return null;
}

export function validateTags(tags: unknown): string | null {
  if (tags === undefined) {
    return null;
  }

  if (!Array.isArray(tags)) {
    return "tags must be an array";
  }

  for (const tag of tags) {
    if (typeof tag !== "string" || tag.trim() === "") {
      return "all tags must be non-empty strings";
    }
  }

  return null;
}

export function validateTopK(topK: unknown): string | null {
  if (topK !== undefined) {
    if (
      !Number.isInteger(topK) ||
      (typeof topK === "number" && (topK < 1 || topK > 10))
    ) {
      return "topK must be an integer from 1 to 10";
    }
  }
  return null;
}
