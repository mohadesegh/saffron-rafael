# RezaRafael — Codex handoff
Preserve official burgundy/gold/emerald printed artwork and physical hinged box, purple satin, cylindrical glass vial and cork. Do not redesign logo or add registration symbols. Existing images are provisional concepts, not verified product photography. Preserve photorealistic art direction, readable live text, full-bleed compositions, no heavy cards or fake SVG saffron.

## Workflow
1. npm install; npm run typecheck; npm run lint; npm run build. Resolve issues before feature work. Add lockfile and CI.
2. Insert Gemini clips in public/media/videos using exact filenames in lib/scenes.ts. Check mobile cropping, contrast and video seeking. Use short GOP H.264, faststart, WebM if useful. Add frame sequences for precise scrubbing where needed.
3. Improve continuous visual transitions using GSAP timelines and match cuts; use reduced-motion static alternatives and preserve keyboard access. Avoid global ScrollTrigger.killAll. Add Flip and R3F only when useful; build exact GLB with approved dimensions and original print texture. Add GLSL liquid transition with static fallback.
4. Complete translations for every user-facing string, localized page metadata and per-route canonical/hreflang. Noindex is intentional until approved. Add sitemap, robots and accurate product schema only after verified data.
5. Replace demo products/prices with approved catalog. Add authenticated admin/CMS, database, stock, server-authoritative prices, tax/shipping, payment provider supported by merchant, webhook idempotency, order status, email and returns. Do not enable real commerce until verified. Add abuse protection, privacy notices and merchant legal pages. Optional enquiry relay is not payment or order storage.
6. Add Playwright tests for home, mobile, keyboard, reduced motion, cart persistence, inquiry, locale, missing videos, failed network; measure Core Web Vitals and test real devices.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
