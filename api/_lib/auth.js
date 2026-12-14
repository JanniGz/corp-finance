import crypto from "node:crypto";
import { del, get, put } from "@vercel/blob";

export const COOKIE_NAME = "pmba6003_session";
export const REMEMBER_MAX_AGE = 60 * 60 * 24 * 30; // 30 days in seconds
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const REMEMBER_TTL_MS = REMEMBER_MAX_AGE * 1000;
export const MAX_PROGRESS_BYTES = 512 * 1024;

const VALID_TABS = new Set(["dashboard", "practice", "mock", "reference", "calculators"]);

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET environment variable is not configured.");
  }
  return secret;
}

export function normalizeIdentifier(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().toLowerCase();
  if (!/^[a-z0-9._@+-]{3,80}$/.test(trimmed)) return null;
  return trimmed;
}

export function userBlobPath(identifier) {
  const hash = crypto.createHash("sha256").update(identifier).digest("hex");
  return `users/${hash}.json`;
}

export function progressBlobPath(userId) {
  return `progress/${userId}.json`;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password, stored) {
  if (typeof password !== "string" || typeof stored !== "string") return false;
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, hexHash] = parts;
  if (!salt || !hexHash) return false;
  const expected = Buffer.from(hexHash, "hex");
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createSessionToken({ uid, identifier, name, remember }) {
  const secret = getAuthSecret();
  const ttl = remember ? REMEMBER_TTL_MS : SESSION_TTL_MS;
  const payload = {
    uid,
    identifier,
    name,
    exp: Date.now() + ttl
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (typeof token !== "string" || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const secret = getAuthSecret();
  const expectedSig = crypto.createHmac("sha256", secret).update(encoded).digest();
  let providedSig;
  try {
    providedSig = Buffer.from(sig, "base64url");
  } catch {
    return null;
  }
  if (expectedSig.length !== providedSig.length) return null;
  if (!crypto.timingSafeEqual(expectedSig, providedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!payload || typeof payload.uid !== "string" || typeof payload.identifier !== "string") {
      return null;
    }
    if (typeof payload.exp !== "number" || Date.now() >= payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(request) {
  const header = request.headers.get("cookie") || "";
  const map = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      map[key] = decodeURIComponent(val);
    } catch {
      map[key] = val;
    }
  }
  return map;
}

export function buildSessionCookie(token, remember) {
  const base = `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Secure`;
  return remember ? `${base}; Max-Age=${REMEMBER_MAX_AGE}` : base;
}

export function buildClearCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0`;
}

export function getAuthenticatedSession(request) {
  const cookies = parseCookies(request);
  const token = cookies[COOKIE_NAME];
  if (!token) return null;
  return verifySessionToken(token);
}

export async function readPrivateJson(pathname) {
  try {
    const result = await get(pathname, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text);
  } catch (err) {
    if (
      err?.name === "BlobNotFoundError" ||
      err?.statusCode === 404 ||
      /not\s*found/i.test(err?.message || "")
    ) {
      return null;
    }
    throw err;
  }
}

export async function writePrivateJson(pathname, data) {
  await put(pathname, JSON.stringify(data), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true
  });
}

export async function deletePrivateBlob(pathname) {
  try {
    await del(pathname);
  } catch (err) {
    if (
      err?.name === "BlobNotFoundError" ||
      err?.statusCode === 404 ||
      /not\s*found/i.test(err?.message || "")
    ) {
      return;
    }
    throw err;
  }
}

export function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, private",
      ...extraHeaders
    }
  });
}

function sanitizeAnswerMap(rawMap) {
  const out = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return out;
  for (const [key, val] of Object.entries(rawMap)) {
    if (typeof key !== "string" || key.length === 0 || key.length > 40) continue;
    if (Number.isInteger(val) && val >= 0 && val <= 4) {
      out[key] = val;
    }
  }
  return out;
}

function sanitizeEliminatedMap(rawMap) {
  const out = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return out;
  for (const [key, val] of Object.entries(rawMap)) {
    if (typeof key !== "string" || key.length === 0 || key.length > 40) continue;
    if (!Array.isArray(val)) continue;
    const cleaned = [...new Set(val.filter((n) => Number.isInteger(n) && n >= 0 && n <= 4))];
    if (cleaned.length > 0) out[key] = cleaned;
  }
  return out;
}

function sanitizeIdList(rawList, limit = 200) {
  if (!Array.isArray(rawList)) return [];
  const seen = new Set();
  for (const item of rawList) {
    if (typeof item === "string" && item.length > 0 && item.length <= 40) {
      seen.add(item);
      if (seen.size >= limit) break;
    }
  }
  return [...seen];
}

function sanitizeString(val, fallback, maxLen = 80) {
  if (typeof val !== "string") return fallback;
  const trimmed = val.slice(0, maxLen);
  return trimmed || fallback;
}

function sanitizeActiveMock(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const questionIds = sanitizeIdList(raw.questionIds, 60);
  if (questionIds.length === 0) return null;
  const totalSec = Number.isFinite(raw.totalSec) && raw.totalSec > 0 ? Math.min(Math.floor(raw.totalSec), 36000) : 10800;
  const remainingSec = Number.isFinite(raw.remainingSec) && raw.remainingSec >= 0 ? Math.min(Math.floor(raw.remainingSec), totalSec) : totalSec;
  const currentIdx = Number.isInteger(raw.currentIdx) && raw.currentIdx >= 0 ? Math.min(raw.currentIdx, questionIds.length - 1) : 0;
  return {
    questionIds,
    answers: sanitizeAnswerMap(raw.answers),
    eliminated: sanitizeEliminatedMap(raw.eliminated),
    flagged: sanitizeIdList(raw.flagged, 60),
    currentIdx,
    remainingSec,
    totalSec,
    mode: raw.mode === "sprint" ? "sprint" : "full",
    savedAt: typeof raw.savedAt === "string" ? raw.savedAt.slice(0, 40) : new Date().toISOString()
  };
}

export function sanitizeProgress(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const pf = src.practiceFilters && typeof src.practiceFilters === "object" ? src.practiceFilters : {};
  const history = Array.isArray(src.mockHistory)
    ? src.mockHistory
        .filter((m) => m && typeof m === "object")
        .slice(0, 30)
        .map((m) => ({
          date: typeof m.date === "string" ? m.date.slice(0, 40) : new Date().toISOString(),
          score: Number.isFinite(m.score) ? Math.max(0, Math.floor(m.score)) : 0,
          total: Number.isFinite(m.total) ? Math.max(1, Math.floor(m.total)) : 33,
          pct: Number.isFinite(m.pct) ? Math.min(100, Math.max(0, Math.round(m.pct))) : 0,
          durationSec: Number.isFinite(m.durationSec) ? Math.max(0, Math.floor(m.durationSec)) : 0,
          mode: m.mode === "sprint" ? "sprint" : "full"
        }))
    : [];

  return {
    theme: src.theme === "dark" ? "dark" : "light",
    practiceAnswers: sanitizeAnswerMap(src.practiceAnswers),
    eliminated: sanitizeEliminatedMap(src.eliminated),
    flagged: sanitizeIdList(src.flagged, 200),
    mockHistory: history,
    lastTab: VALID_TABS.has(src.lastTab) ? src.lastTab : "dashboard",
    lastQuestionId:
      typeof src.lastQuestionId === "string" && src.lastQuestionId.length > 0 && src.lastQuestionId.length <= 40
        ? src.lastQuestionId
        : null,
    practiceFilters: {
      topic: sanitizeString(pf.topic, "ALL", 30),
      source: sanitizeString(pf.source, "ALL", 60),
      type: sanitizeString(pf.type, "ALL", 30),
      difficulty: sanitizeString(pf.difficulty, "ALL", 30),
      status: sanitizeString(pf.status, "ALL", 30),
      search: typeof pf.search === "string" ? pf.search.slice(0, 120) : "",
      shuffle: Boolean(pf.shuffle)
    },
    activeMock: sanitizeActiveMock(src.activeMock),
    updatedAt:
      typeof src.updatedAt === "string" && src.updatedAt.length <= 40
        ? src.updatedAt
        : new Date().toISOString()
  };
}

export async function readJsonBody(request, maxBytes = MAX_PROGRESS_BYTES) {
  const text = await request.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) {
    const err = new Error("Payload too large");
    err.statusCode = 413;
    throw err;
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    const err = new Error("Invalid JSON body");
    err.statusCode = 400;
    throw err;
  }
}
