# RezaRafael Development Roadmap

## Current state

The project is a Next.js App Router storefront scaffold with locale routes, a scroll-led story, poster-backed video slots, a persistent local cart, product and inquiry pages, and an optional server-side inquiry relay. The existing catalog and prices are samples. No generated story videos, merchant backend, authenticated accounts, or live payment flow are present.

The approved packaging PDF contains a burgundy, gold, and emerald print proof. The physical reference photo shows a plain black hinged box, purple satin, a cylindrical glass vial, and cork. The approved art-direction image is a concept image, not verified product photography. Keep these sources distinct; do not infer box dimensions or use concept imagery as product evidence.

## Phase 0: Baseline and repository hygiene — complete

- Installed dependencies and generated `package-lock.json`.
- Confirmed strict typecheck and production build pass; cleared the two lint warnings.
- Scoped Turbopack to this workspace to avoid resolving the user profile as the project root.

## Phase 1: Experience foundation and verification — complete

- Add unit and browser-test infrastructure around the current routes and cart behavior.
- Verify responsive navigation, keyboard use, locale routing, reduced motion, missing-video poster fallback, inquiry safety, and cart persistence.
- Refine the cinematic journey only against approved references; keep video loading proximity-based and provide static/mobile fallbacks.
- Run browser checks at desktop and mobile sizes, then address measured accessibility and layout failures.
- Added Vitest catalog helper coverage and Playwright coverage for all five locales, skip navigation, mobile overflow, reduced motion, hero action spacing, missing-video posters, cart persistence, and inquiry success/failure states.
- Fixed the measured overlap between the hero collection button and journey link, removed an LCP warning on the first collection image, and eliminated lint and workspace-root warnings.
- Added a localized full-width editorial interlude after the hero, refined mobile type and action spacing, and changed the final scene to the physical packaging reference with independent scroll motion. The reference photo remains documentation, not campaign photography.
- Reworked the first screen into a cream navigation capsule, photographic saffron hero with three localized story facts, and a sample product lineup before the process story. Kept sample names/prices explicitly labeled and did not add fabricated testimonials or sales metrics.
- Verification: 2 unit tests and 15 browser tests pass; strict typecheck, lint, and production build pass. Desktop and mobile hero layouts were visually checked, including mobile collision and overflow measurements.

## Phase 2: Verified product content and localization

- Obtain merchant-approved product names, variants, weights, ingredients, origin and traceability claims, prices, imagery, and shipping destinations.
- Complete translations for every customer-facing string in English, Turkish, German, French, and Italian; provide localized metadata, canonical and hreflang URLs, and currency formatting.
- Keep noindex until the merchant approves launch content and SEO.

## Phase 3: Commerce and operations

- Select the merchant-supported country, payment provider, tax and shipping rules, legal entity, return policy, and privacy requirements before enabling payment.
- Add server-authoritative catalog and inventory, authenticated customer accounts, order history and tracking, idempotent payment webhooks, and transactional email.
- Add role-protected admin workflows for products, inventory, orders, localized content, and media. Keep wholesale enquiries separate from orders.

## Phase 4: Approved media, 3D, and performance

- Supply licensed, approved photography/video for all twelve story beats using the filenames in `lib/scenes.ts`; optimize delivery and validate seeking, mobile crops, and contrast.
- Build the interactive package model only after receiving approved dimensions and print textures. Preserve the physical box, satin, vial, and cork; do not approximate them with invented geometry or artwork.
- Add WebGL or shader transitions only where they improve the story, with reduced-motion and non-WebGL fallbacks.
- Measure Lighthouse, Core Web Vitals, and WCAG 2.2 AA against production-like assets and real-device constraints.

## Release gates

- No sample product, price, packaging claim, or concept image is represented as approved commerce content.
- No live payment is activated before provider, country, shipping, tax, and legal requirements are confirmed.
- No production release is claimed until tests, accessibility, performance, security, and merchant acceptance criteria pass.
