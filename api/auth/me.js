import {
  getAuthenticatedSession,
  jsonResponse,
  progressBlobPath,
  readPrivateJson,
  sanitizeProgress
} from "../_lib/auth.js";

export async function GET(request) {
  try {
    const session = getAuthenticatedSession(request);
    if (!session) {
      return jsonResponse({ authenticated: false, user: null, progress: null }, 200);
    }

    const storedProgress = await readPrivateJson(progressBlobPath(session.uid));
    const progress = sanitizeProgress(storedProgress);

    return jsonResponse({
      authenticated: true,
      user: {
        id: session.uid,
        identifier: session.identifier,
        displayName: session.name || session.identifier
      },
      progress
    });
  } catch (err) {
    console.error("auth/me error:", err);
    return jsonResponse({ error: "Failed to check session." }, 500);
  }
}
