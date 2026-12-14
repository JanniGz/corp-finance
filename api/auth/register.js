import crypto from "node:crypto";
import {
  buildSessionCookie,
  createSessionToken,
  hashPassword,
  jsonResponse,
  normalizeIdentifier,
  progressBlobPath,
  readJsonBody,
  readPrivateJson,
  sanitizeProgress,
  userBlobPath,
  writePrivateJson
} from "../_lib/auth.js";

export async function POST(request) {
  try {
    const body = await readJsonBody(request);
    const normId = normalizeIdentifier(body.identifier);
    if (!normId) {
      return jsonResponse(
        { error: "Enter a valid username or email (3–80 characters; letters, numbers, . _ @ + -)." },
        400
      );
    }

    const password = body.password;
    if (typeof password !== "string" || password.length < 6 || password.length > 128) {
      return jsonResponse({ error: "Password must be between 6 and 128 characters." }, 400);
    }

    const userPath = userBlobPath(normId);
    const existing = await readPrivateJson(userPath);
    if (existing) {
      return jsonResponse(
        { error: "An account with this email or username already exists. Please sign in." },
        409
      );
    }

    const displayName =
      typeof body.displayName === "string" && body.displayName.trim()
        ? body.displayName.trim().slice(0, 60)
        : normId;

    const user = {
      id: crypto.randomUUID(),
      identifier: normId,
      displayName,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };

    const progress = sanitizeProgress(body.initialProgress);
    progress.updatedAt = new Date().toISOString();

    await writePrivateJson(userPath, user);
    await writePrivateJson(progressBlobPath(user.id), progress);

    const remember = body.remember !== false;
    const token = createSessionToken({
      uid: user.id,
      identifier: user.identifier,
      name: user.displayName,
      remember
    });

    return jsonResponse(
      {
        authenticated: true,
        user: { id: user.id, identifier: user.identifier, displayName: user.displayName },
        progress
      },
      201,
      { "Set-Cookie": buildSessionCookie(token, remember) }
    );
  } catch (err) {
    if (err?.statusCode === 400 || err?.statusCode === 413) {
      return jsonResponse({ error: err.message }, err.statusCode);
    }
    console.error("register error:", err);
    return jsonResponse({ error: "Registration failed. Please try again." }, 500);
  }
}
