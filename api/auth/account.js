import {
  buildClearCookie,
  deletePrivateBlob,
  getAuthenticatedSession,
  jsonResponse,
  progressBlobPath,
  userBlobPath
} from "../_lib/auth.js";

export async function DELETE(request) {
  try {
    const session = getAuthenticatedSession(request);
    if (!session) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    await Promise.all([
      deletePrivateBlob(userBlobPath(session.identifier)),
      deletePrivateBlob(progressBlobPath(session.uid))
    ]);

    return jsonResponse({ ok: true }, 200, { "Set-Cookie": buildClearCookie() });
  } catch (err) {
    console.error("delete account error:", err);
    return jsonResponse({ error: "Failed to delete account." }, 500);
  }
}
