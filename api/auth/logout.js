import { buildClearCookie, jsonResponse } from "../_lib/auth.js";

export async function POST() {
  return jsonResponse({ ok: true }, 200, { "Set-Cookie": buildClearCookie() });
}
