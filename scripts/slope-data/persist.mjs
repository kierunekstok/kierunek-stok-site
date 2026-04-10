import fs from "node:fs/promises";
import {
  HISTORY_DATA_FILE,
  RESORTS_DATA_FILE,
  SOURCE_STATE_FILE,
} from "./constants.mjs";

async function readJson(filePath, fallback) {
  try {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
  } catch {
    return fallback;
  }
}

export async function loadPersistence() {
  const [resorts, history, sourceState] = await Promise.all([
    readJson(RESORTS_DATA_FILE, { generatedAt: null, resorts: [] }),
    readJson(HISTORY_DATA_FILE, { generatedAt: null, history: {} }),
    readJson(SOURCE_STATE_FILE, { generatedAt: null, sources: {} }),
  ]);

  return { resorts, history, sourceState };
}

export async function savePersistence(payload) {
  await Promise.all([
    fs.writeFile(RESORTS_DATA_FILE, `${JSON.stringify(payload.resorts, null, 2)}\n`),
    fs.writeFile(HISTORY_DATA_FILE, `${JSON.stringify(payload.history, null, 2)}\n`),
    fs.writeFile(SOURCE_STATE_FILE, `${JSON.stringify(payload.sourceState, null, 2)}\n`),
  ]);
}

export function diffResortRecords(previousRecord, nextRecord) {
  if (!previousRecord) {
    return [
      {
        field: "record",
        previous: null,
        next: "created",
      },
    ];
  }

  const trackedFields = [
    "level",
    "lifts",
    "parking",
    "gastronomy",
    "skiSchool",
    "rental",
    "familyAttractions",
    "accommodationNearby",
    "shortRecommendation",
    "sourceStatus",
    "notes",
  ];

  return trackedFields
    .filter((field) => JSON.stringify(previousRecord[field]) !== JSON.stringify(nextRecord[field]))
    .map((field) => ({
      field,
      previous: previousRecord[field] ?? null,
      next: nextRecord[field] ?? null,
    }));
}
