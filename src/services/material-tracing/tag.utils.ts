/**
 * Normalizes a repeatable query parameter (`?tags=a&tags=b` arrives as an
 * array, `?tags=a` as a string) to an array of tag filter entries
 * (`<tagId>` or `<tagId>:<value>`).
 */
export const toTagFilterList = (
  raw: string | Array<string> | undefined,
): Array<string> => {
  if (raw === undefined) {
    return [];
  }

  return (Array.isArray(raw) ? raw : [raw]).filter((entry) => entry !== '');
};

/** Splits a filter entry at the first colon (the value may contain colons). */
export const parseTagFilterEntry = (
  entry: string,
): { tagId: string; value?: string } => {
  const separator = entry.indexOf(':');
  if (separator === -1) {
    return { tagId: entry };
  }

  return {
    tagId: entry.slice(0, separator),
    value: entry.slice(separator + 1),
  };
};

export const buildTagFilterEntry = (tagId: string, value?: string): string =>
  value ? `${tagId}:${value}` : tagId;

/** Adds the tag filter (AND) and `include=tags` to a list request. */
export const appendTagListParams = (
  url: URL,
  options?: { tags?: Array<string>; includeTags?: boolean },
): void => {
  for (const tag of options?.tags ?? []) {
    url.searchParams.append('tags', tag);
  }

  if (options?.includeTags) {
    url.searchParams.append('include', 'tags');
  }
};
