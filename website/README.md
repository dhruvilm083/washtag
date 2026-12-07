# Washtag website

`index.html` is the showcase page and `app/` is the Washtag web app (PWA). No build step.
Hosted on Cloudflare Workers (see `../cloudflare/README.md`); every push to `main` deploys it.

Light and dark themes follow the visitor's device setting; the round button in the header switches between them and remembers the choice.

The phone screens on the showcase page are drawn in HTML/CSS with example items, not real screenshots.

## Web app (`app/`)

Installable web app with Scan, Index, This load and Household screens. Everything is saved in the browser and works offline apart from scanning. In Safari: Share → Add to Home Screen.

- AI calls go to `/api/washtag` (the Worker, using `backend/src/web.ts`). It needs the `GEMINI_API_KEY` secret (optional: `GEMINI_MODEL`).
- Barcodes are decoded on the device (BarcodeDetector, or the bundled ZXing in `app/vendor/`, Apache-2.0). Product lookup uses UPCitemdb and Open Facts straight from the browser, relayed through `/api/washtag` if the browser blocks it.
- Ads: fill in `ADSENSE` in `app/js/config.js` once AdSense approves the site.
- After changing app files, bump `VERSION` in `app/sw.js`.
