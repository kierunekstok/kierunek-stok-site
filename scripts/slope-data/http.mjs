import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { setTimeout as delay } from "node:timers/promises";
import {
  FETCH_RATE_LIMIT_MS,
  FETCH_RETRY_BASE_DELAY_MS,
  FETCH_RETRY_COUNT,
  FETCH_TIMEOUT_MS,
} from "./constants.mjs";

const execFileAsync = promisify(execFile);
const hostLastRequestAt = new Map();
const robotsCache = new Map();

function hashContent(input) {
  return crypto.createHash("sha256").update(input).digest("hex");
}

function parseHeaderValue(headersText, headerName) {
  const regex = new RegExp(`^${headerName}:\\s*(.+)$`, "gim");
  const matches = [...headersText.matchAll(regex)];
  return matches.length ? matches.at(-1)[1].trim() : null;
}

function parseRobots(content) {
  const rulesByAgent = new Map();
  let currentAgents = [];

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf(":");

    if (separatorIndex === -1) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();

    if (key === "user-agent") {
      currentAgents = [value.toLowerCase()];

      if (!rulesByAgent.has(currentAgents[0])) {
        rulesByAgent.set(currentAgents[0], []);
      }
      continue;
    }

    if (!currentAgents.length || (key !== "allow" && key !== "disallow")) {
      continue;
    }

    for (const agent of currentAgents) {
      if (!rulesByAgent.has(agent)) {
        rulesByAgent.set(agent, []);
      }

      rulesByAgent.get(agent).push({
        type: key,
        path: value,
      });
    }
  }

  return rulesByAgent;
}

function isAllowedByRules(rules, pathname) {
  let matchedRule = null;

  for (const rule of rules) {
    if (!rule.path) {
      continue;
    }

    if (pathname.startsWith(rule.path)) {
      if (!matchedRule || rule.path.length > matchedRule.path.length) {
        matchedRule = rule;
      }
    }
  }

  if (!matchedRule) {
    return true;
  }

  return matchedRule.type !== "disallow";
}

async function curlGet(url, extraArgs = []) {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "kierunek-stok-"));
  const headerFile = path.join(tempDir, "headers.txt");
  const bodyFile = path.join(tempDir, "body.txt");

  try {
    await execFileAsync("curl", [
      "-L",
      "-sS",
      "--max-time",
      String(Math.ceil(FETCH_TIMEOUT_MS / 1000)),
      "-A",
      "KierunekStokBot/1.0 (+https://kierunek-stok-site.vercel.app)",
      "-D",
      headerFile,
      "-o",
      bodyFile,
      ...extraArgs,
      url,
    ]);

    const [headersText, body] = await Promise.all([
      fs.readFile(headerFile, "utf8").catch(() => ""),
      fs.readFile(bodyFile, "utf8").catch(() => ""),
    ]);

    const statusMatch = headersText.match(/HTTP\/[\d.]+\s+(\d{3})/g);
    const httpStatus = statusMatch
      ? Number(statusMatch.at(-1).match(/(\d{3})$/)?.[1] ?? 0)
      : 0;

    return {
      ok: true,
      httpStatus,
      headersText,
      body,
      etag: parseHeaderValue(headersText, "etag"),
      lastModified: parseHeaderValue(headersText, "last-modified"),
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

async function readRobots(url) {
  const { origin } = new URL(url);

  if (robotsCache.has(origin)) {
    return robotsCache.get(origin);
  }

  try {
    const response = await curlGet(`${origin}/robots.txt`);

    if (!response.ok || response.httpStatus >= 400) {
      robotsCache.set(origin, null);
      return null;
    }

    const parsed = parseRobots(response.body);
    robotsCache.set(origin, parsed);
    return parsed;
  } catch {
    robotsCache.set(origin, null);
    return null;
  }
}

export async function assertRobotsAllowed(url) {
  const robots = await readRobots(url);

  if (!robots) {
    return;
  }

  const { pathname } = new URL(url);
  const wildcardRules = robots.get("*") ?? [];

  if (!isAllowedByRules(wildcardRules, pathname || "/")) {
    throw new Error(`robots_disallow:${url}`);
  }
}

async function enforceRateLimit(url) {
  const { host } = new URL(url);
  const lastRequestAt = hostLastRequestAt.get(host) ?? 0;
  const waitTime = FETCH_RATE_LIMIT_MS - (Date.now() - lastRequestAt);

  if (waitTime > 0) {
    await delay(waitTime);
  }

  hostLastRequestAt.set(host, Date.now());
}

export async function fetchSource(url, previousState = {}) {
  await assertRobotsAllowed(url);

  let attempt = 0;
  let lastError = null;

  while (attempt <= FETCH_RETRY_COUNT) {
    try {
      await enforceRateLimit(url);

      const curlArgs = [];

      if (previousState.etag) {
        curlArgs.push("-H", `If-None-Match: ${previousState.etag}`);
      }

      if (previousState.lastModified) {
        curlArgs.push("-H", `If-Modified-Since: ${previousState.lastModified}`);
      }

      const response = await curlGet(url, curlArgs);

      if (response.httpStatus === 304) {
        return {
          ok: true,
          status: 304,
          url,
          changed: false,
          html: null,
          contentHash: previousState.contentHash ?? null,
          etag: previousState.etag ?? null,
          lastModified: previousState.lastModified ?? null,
          checkedAt: new Date().toISOString(),
        };
      }

      if (response.httpStatus >= 400 || response.httpStatus === 0) {
        throw new Error(`http_${response.httpStatus || "unknown"}`);
      }

      const contentHash = hashContent(response.body);

      return {
        ok: true,
        status: response.httpStatus,
        url,
        html: response.body,
        changed: contentHash !== (previousState.contentHash ?? null),
        contentHash,
        etag: response.etag,
        lastModified: response.lastModified,
        checkedAt: new Date().toISOString(),
      };
    } catch (error) {
      lastError = error;

      if (attempt === FETCH_RETRY_COUNT) {
        break;
      }

      await delay(FETCH_RETRY_BASE_DELAY_MS * (attempt + 1));
      attempt += 1;
    }
  }

  return {
    ok: false,
    status: null,
    url,
    html: null,
    changed: false,
    contentHash: previousState.contentHash ?? null,
    etag: previousState.etag ?? null,
    lastModified: previousState.lastModified ?? null,
    checkedAt: new Date().toISOString(),
    error: lastError instanceof Error ? lastError.message : "unknown_fetch_error",
  };
}
