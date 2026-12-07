// Washtag on Cloudflare Workers: the static site in website/ is served as Workers static
// assets, and this Worker only runs for /api/* (see run_worker_first in wrangler.jsonc).
// It replaces the Vercel function api/washtag.ts and the vercel.json rewrite.
//
// Secrets (npx wrangler secret put NAME): GEMINI_API_KEY, APP_TOKEN. Optional var: GEMINI_MODEL.

import { handleWebApi, type WebEnv } from "../../backend/src/web";

interface Env extends WebEnv {
  ASSETS: { fetch(req: Request): Promise<Response> };
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);

    // The iPhone app calls /api/v1/<op>; Vercel rewrote that to /api/washtag?op=<op>.
    const v1 = url.pathname.match(/^\/api\/v1\/([a-z]+)\/?$/);
    if (v1) {
      url.pathname = "/api/washtag";
      url.searchParams.set("op", v1[1]);
      return handleWebApi(new Request(url, req), env);
    }
    if (url.pathname === "/api/washtag" || url.pathname === "/api/washtag/") return handleWebApi(req, env);

    return env.ASSETS.fetch(req);
  },
};
