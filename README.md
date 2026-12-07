# Washtag

A free laundry planner that runs in the browser. It reads laundry care labels and product barcodes,
turns them into clear Wash / Dry / Care / Do-not instructions, keeps a saved index labelled by
household member, and plans "this load" with detergent amounts.

Live at https://washtag.daedalus.productions (web app at `/app/`).

## Layout

```
website/      showcase site + website/app/ (the web app / PWA, no build step)
cloudflare/   Cloudflare Worker: serves website/ and the /api routes (see cloudflare/README.md)
backend/src/  the API itself, shared by the Worker and the older Vercel function
  web.ts                   /api/washtag?op=... handler (same-site check, product relay)
  api.ts                   AI routes: label, digits, enrich, suggest, appliance, websearch
  prompts.ts               prompts (Gemini, default model gemini-3.8-flash)
api/          Vercel function (old host, still running until it's retired)
```

## Deploy

Every push to `main` deploys to Cloudflare through `.github/workflows/deploy-cloudflare.yml`.
The Worker needs one secret, `GEMINI_API_KEY` (free key from aistudio.google.com).

Everything runs on free tiers: Gemini API free tier, UPCitemdb free lookups (100 a day),
Open Products/Beauty/Food Facts, and the Cloudflare Workers free plan.
