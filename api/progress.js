import {
  getAuthenticatedSession,
  jsonResponse,
  progressBlobPath,
  readJsonBody,
  readPrivateJson,
  sanitizeProgress,
  writePrivateJson
} from "./_lib/auth.js";

export async function GET(request) {
  try {
    const session = getAuthenticatedSession(request);
    if (!session) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const stored = await readPrivateJson(progressBlobPath(session.uid));
    return jsonResponse({ progress: sanitizeProgress(stored) }, 200);
  } catch (err) {
    console.error("get progress error:", err);
    return jsonResponse({ error: "Failed to load progress." }, 500);
  }
}

export async function PUT(request) {
  try {
    const session = getAuthenticatedSession(request);
    if (!session) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const body = await readJsonBody(request);
    const progress = sanitizeProgress(body?.progress);
    progress.updatedAt = new Date().toISOString();

    await writePrivateJson(progressBlobPath(session.uid), progress);
    return jsonResponse({ ok: true, updatedAt: progress.updatedAt }, 200);
  } catch (err) {
    if (err?.statusCode === 400 || err?.statusCode === 413) {
      return jsonResponse({ error: err.message }, err.statusCode);
    }
    console.error("save progress error:", err);
    return jsonResponse({ error: "Failed to save progress." }, 500);
  }
}
