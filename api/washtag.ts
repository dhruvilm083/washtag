// Washtag web app API (Vercel Edge Function), served from the same site as the web app.
// The handler itself is in backend/src/web.ts, shared with the Cloudflare Worker.

import { handleWebApi } from "../backend/src/web";

export const config = { runtime: "edge" };

declare const process: { env: Record<string, string | undefined> };

export default function handler(req: Request): Promise<Response> {
  return handleWebApi(req, process.env);
}
