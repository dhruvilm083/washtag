// Washtag web app API (Vercel Edge Function), served from the same site as the web app.
// The handler itself is in backend/src/web.ts, shared with the Cloudflare Worker.
// vercel.json maps /api/v1/<op> here for the iPhone app.

import { handleWebApi } from "../backend/src/web";

export const config = { runtime: "edge" };

declare const process: { env: Record<string, string | undefined> };

export default function handler(req: Request): Promise<Response> {
  return handleWebApi(req, process.env);
}
