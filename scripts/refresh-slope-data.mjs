import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STALE_AFTER_HOURS } from "./slope-data/constants.mjs";
import { fetchSource } from "./slope-data/http.mjs";
import { buildShortRecommendation, parseResort } from "./slope-data/parsers.mjs";
import { diffResortRecords, loadPersistence, savePersistence } from "./slope-data/persist.mjs";
import { resortSourceConfigs } from "./slope-data/sources.mjs";
import { normalizeNullableText, validateResortRecord } from "./slope-data/validators.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isDryRun = process.argv.includes("--dry-run");

function sortBySlug(items) {
  return [...items].sort((left, right) => left.slug.localeCompare(right.slug, "pl"));
}

function toIsoNow() {
  return new Date().toISOString();
}

function isStale(lastCheckedAt) {
  if (!lastCheckedAt) {
    return true;
  }

  const diffMs = Date.now() - new Date(lastCheckedAt).getTime();
  return diffMs > STALE_AFTER_HOURS * 60 * 60 * 1000;
}

function normalizeFieldMap(fields) {
  const normalized = {};

  for (const [key, value] of Object.entries(fields)) {
    if (Array.isArray(value)) {
      normalized[key] = value.filter(Boolean);
      continue;
    }

    if (key === "sourceUrls") {
      normalized[key] = value;
      continue;
    }

    normalized[key] = normalizeNullableText(value);
  }

  return normalized;
}

function createSourceStatus(fetchResults, previousRecord) {
  const failedFetches = fetchResults.filter((entry) => !entry.ok);

  if (failedFetches.length === 0) {
    return "active";
  }

  if (previousRecord?.lastCheckedAt && isStale(previousRecord.lastCheckedAt)) {
    return "stale";
  }

  return "temporarily_failed";
}

function mergeWithFallback(nextRecord, previousRecord) {
  if (!previousRecord) {
    return nextRecord;
  }

  const merged = { ...nextRecord };

  for (const key of [
    "level",
    "lifts",
    "parking",
    "gastronomy",
    "skiSchool",
    "rental",
    "familyAttractions",
    "accommodationNearby",
    "shortRecommendation",
  ]) {
    if (!merged[key] && previousRecord[key]) {
      merged[key] = previousRecord[key];
    }
  }

  return merged;
}

function ensureNotes(notes, fetchResults, validationErrors) {
  const merged = [...notes];

  for (const result of fetchResults) {
    if (!result.ok) {
      merged.push(`Źródło chwilowo niedostępne: ${result.url} (${result.error})`);
    }
  }

  for (const error of validationErrors) {
    merged.push(`Walidacja: ${error}`);
  }

  return [...new Set(merged)];
}

async function refreshResorts() {
  const persisted = await loadPersistence();
  const previousResorts = new Map(
    persisted.resorts.resorts.map((record) => [record.slug, record]),
  );
  const nextSourceState = {
    generatedAt: toIsoNow(),
    sources: { ...persisted.sourceState.sources },
  };
  const nextHistory = {
    generatedAt: toIsoNow(),
    history: { ...persisted.history.history },
  };
  const resorts = [];

  for (const config of resortSourceConfigs) {
    const previousRecord = previousResorts.get(config.slug);
    const htmlByField = {};
    const fetchResults = [];

    for (const [fieldKey, url] of Object.entries(config.sources)) {
      const sourceStateKey = `${config.slug}:${fieldKey}`;
      const previousState = persisted.sourceState.sources[sourceStateKey] ?? {};
      const result = await fetchSource(url, previousState);

      fetchResults.push(result);

      nextSourceState.sources[sourceStateKey] = {
        slug: config.slug,
        fieldKey,
        url,
        checkedAt: result.checkedAt,
        status: result.ok ? "active" : "temporarily_failed",
        httpStatus: result.status,
        etag: result.etag,
        lastModified: result.lastModified,
        contentHash: result.contentHash,
        errorMessage: result.error ?? null,
      };

      if (result.ok && result.html) {
        htmlByField[fieldKey] = result.html;
      }
    }

    const parsed = parseResort(config, htmlByField);
    const normalizedFields = normalizeFieldMap(parsed.fields);

    let nextRecord = {
      ...normalizedFields,
      fieldSources: parsed.fieldSources,
      lastCheckedAt: toIsoNow(),
      lastUpdatedAt: previousRecord?.lastUpdatedAt ?? toIsoNow(),
      sourceStatus: createSourceStatus(fetchResults, previousRecord),
      notes: parsed.notes,
      errorMessage: null,
    };

    nextRecord = mergeWithFallback(nextRecord, previousRecord);
    nextRecord.shortRecommendation = buildShortRecommendation(config.name, nextRecord);

    const validation = validateResortRecord(nextRecord);
    nextRecord.notes = ensureNotes(nextRecord.notes, fetchResults, validation.errors);

    if (!validation.valid && previousRecord) {
      nextRecord = {
        ...previousRecord,
        lastCheckedAt: toIsoNow(),
        sourceStatus: createSourceStatus(fetchResults, previousRecord),
        notes: ensureNotes(previousRecord.notes ?? [], fetchResults, validation.errors),
        errorMessage: validation.errors.join(", "),
      };
    }

    const diff = diffResortRecords(previousRecord, nextRecord);

    if (diff.length > 0) {
      nextRecord.lastUpdatedAt = toIsoNow();
      nextHistory.history[config.slug] = [
        {
          at: toIsoNow(),
          changes: diff,
        },
        ...(nextHistory.history[config.slug] ?? []),
      ].slice(0, 25);
    }

    resorts.push(nextRecord);
  }

  const output = {
    resorts: {
      generatedAt: toIsoNow(),
      resorts: sortBySlug(resorts),
    },
    history: nextHistory,
    sourceState: nextSourceState,
  };

  if (!isDryRun) {
    await savePersistence(output);
  }

  return output;
}

const summary = await refreshResorts();

if (isDryRun) {
  await fs.writeFile(
    path.join(__dirname, "../.tmp-slope-refresh-preview.json"),
    `${JSON.stringify(summary.resorts, null, 2)}\n`,
  );
}

console.log(
  JSON.stringify(
    {
      dryRun: isDryRun,
      generatedAt: summary.resorts.generatedAt,
      resorts: summary.resorts.resorts.map((resort) => ({
        slug: resort.slug,
        sourceStatus: resort.sourceStatus,
        lastUpdatedAt: resort.lastUpdatedAt,
        notesCount: resort.notes.length,
      })),
    },
    null,
    2,
  ),
);
