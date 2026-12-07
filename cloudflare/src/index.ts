// Washtag on Cloudflare Workers: the static site in website/ is served as Workers static
// assets, and this Worker only runs for /api/* (see run_worker_first in wrangler.jsonc).
// It replaces the Vercel function api/washtag.ts.
//
// Secret (npx wrangler secret put GEMINI_API_KEY). Optional var: GEMINI_MODEL.

import { handleWebApi, type WebEnv } from "../../backend/src/web";

interface Env extends WebEnv {
  ASSETS: { fetch(req: Request): Promise<Response> };
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/api/washtag" || url.pathname === "/api/washtag/") return handleWebApi(req, env);
    return env.ASSETS.fetch(req);
  },
};
