import path from "node:path";

export const ROOT_DIR = path.resolve(import.meta.dirname, "../..");
export const DATA_DIR = path.join(ROOT_DIR, "data");
export const RESORTS_DATA_FILE = path.join(DATA_DIR, "slope-resorts.json");
export const HISTORY_DATA_FILE = path.join(DATA_DIR, "slope-history.json");
export const SOURCE_STATE_FILE = path.join(DATA_DIR, "slope-source-state.json");

export const FETCH_TIMEOUT_MS = 12_000;
export const FETCH_RETRY_COUNT = 2;
export const FETCH_RETRY_BASE_DELAY_MS = 400;
export const FETCH_RATE_LIMIT_MS = 800;
export const STALE_AFTER_HOURS = 72;
