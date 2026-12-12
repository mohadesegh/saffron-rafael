# RezaRafael · Next.js storefront
Development handoff, not a live production store. Node 20.9+ (22 recommended).

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```
Open http://localhost:3000. No CDN needed for GSAP or Lenis. Copy .env.example to .env.local only if configuring optional server-side inquiry relay. No charge is made. Retail checkout and wholesale are validated inquiries; when no relay is configured, the response explicitly says nothing was sent. Cart persists locally. Sample catalog is not approved. The included art assets are provisional from V10. No generated Gemini videos are included.

Vitest covers catalog locale and currency helpers. Playwright runs the storefront suite in Chromium and starts a local development server automatically; install its browser binary once with `npx playwright install chromium`.

## Routes
/en, /tr, /de, /fr, /it and /[locale]/shop, /shop/[id], /cart, /checkout, /wholesale (under each locale). Locale routes and translated shell/hero exist; story and commerce body remain English. SEO metadata scaffold and noindex; review before enabling indexing.

## Video slots
Place MP4s under public/media/videos, with filenames in lib/scenes.ts (01–12). Hero loops when visible; chapters seek with ScrollTrigger. Posters remain if videos are missing. For best results encode short GOP and faststart, e.g. `ffmpeg -i input.mp4 -c:v libx264 -pix_fmt yuv420p -crf 21 -g 12 -movflags +faststart -an output.mp4`. Use clips with consistent camera, clean left/right space, no embedded UI. MotionRoot provides Lenis and route-entry wipe. Read AGENTS.md for next steps.

## Verification
Dependencies/build not yet verified in the delivery environment. Run all checks locally; do not treat this as production-ready. No database, payment processing, authenticated admin, exact 3D model, or fully translated content is included.
