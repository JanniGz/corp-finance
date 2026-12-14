import {
  buildSessionCookie,
  createSessionToken,
  jsonResponse,
  normalizeIdentifier,
  progressBlobPath,
  readJsonBody,
  readPrivateJson,
  sanitizeProgress,
  userBlobPath,
  verifyPassword
} from "../_lib/auth.js";

export async function POST(request) {
  try {
    const body = await readJsonBody(request, 16 * 1024);
    const normId = normalizeIdentifier(body.identifier);
    const password = body.password;
    if (!normId || typeof password !== "string" || !password) {
      return jsonResponse({ error: "Please enter your email/username and password." }, 400);
    }

    const user = await readPrivateJson(userBlobPath(normId));
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return jsonResponse({ error: "Invalid email/username or password." }, 401);
    }

    const storedProgress = await readPrivateJson(progressBlobPath(user.id));
    const progress = sanitizeProgress(storedProgress);

    const remember = body.remember !== false;
    const token = createSessionToken({
      uid: user.id,
      identifier: user.identifier,
      name: user.displayName || user.identifier,
      remember
    });

    return jsonResponse(
      {
        authenticated: true,
        user: {
          id: user.id,
          identifier: user.identifier,
          displayName: user.displayName || user.identifier
        },
        progress
      },
      200,
      { "Set-Cookie": buildSessionCookie(token, remember) }
    );
  } catch (err) {
    if (err?.statusCode === 400 || err?.statusCode === 413) {
      return jsonResponse({ error: err.message }, err.statusCode);
    }
    console.error("login error:", err);
    return jsonResponse({ error: "Sign in failed. Please try again." }, 500);
  }
}
