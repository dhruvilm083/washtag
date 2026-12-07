# Washtag on Cloudflare Workers

Serves `website/` as static assets and the `/api` routes from `src/index.ts`
(the same handler as Vercel's `api/washtag.ts`, in `backend/src/web.ts`).
Live address: https://washtag.daedalus.productions

- Deploys: `.github/workflows/deploy-cloudflare.yml` on every push to `main`
  (repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).
- Secrets, once: `npx wrangler secret put GEMINI_API_KEY` and `npx wrangler secret put APP_TOKEN`.
- Local test: put `GEMINI_API_KEY=...` and `APP_TOKEN=...` in `cloudflare/.dev.vars`, then
  `npm install && npx wrangler dev`.
- Headers for `/app/sw.js` and the manifest live in `website/_headers`.
