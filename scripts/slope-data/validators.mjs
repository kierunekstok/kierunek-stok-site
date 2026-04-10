const REQUIRED_FIELDS = [
  "name",
  "slug",
  "officialWebsite",
  "sourceUrls",
  "shortRecommendation",
  "lastCheckedAt",
  "lastUpdatedAt",
  "sourceStatus",
];

export function validateResortRecord(record) {
  const errors = [];

  for (const field of REQUIRED_FIELDS) {
    const value = record[field];
    const isEmptyArray = Array.isArray(value) && value.length === 0;

    if (value == null || value === "" || isEmptyArray) {
      errors.push(`missing:${field}`);
    }
  }

  if (!["active", "temporarily_failed", "stale"].includes(record.sourceStatus)) {
    errors.push("invalid:sourceStatus");
  }

  if (typeof record.fieldSources !== "object" || record.fieldSources == null) {
    errors.push("invalid:fieldSources");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function normalizeNullableText(value) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized.length ? normalized : null;
}
