# Style Advisor V2: baseline and architecture proposal

Status: DRAFT architecture, with product direction confirmed on 2026-12-20. Source: `main` at `e2b462571ba80b2ef2779c39876f66de129c9854`. Work branch: `development/style-v2`.

## Product boundary

Fit For You in this repository is an AI-assisted clothing/style advisor. The separate `Fit-For-You` training-coach repository is a different product. Keep this repository's current screens and assets as reference while the replacement is built incrementally.

The verified working *intent* is: choose preferences, receive a personal outfit recommendation, and explore products at other stores. The owner confirmed outbound retailer discovery as the relevant shopping path. The presence of a shop, cart, payment badges, and checkout button does not establish a working commerce business; do not promise checkout, shipping, payment, or inventory.

## Evidence from the current repository

- Frontend: static HTML/CSS and a large `img/script.js`; Firebase Auth/Firestore imports are loaded from a CDN. The frontend calls `http://localhost:3000/api/recommendation`.
- Backend: `img/backend-server/server.js` uses Express, Firebase Admin, and `@google/generative-ai`. It has no tracked backend `package.json`; the root manifest lists only `mysql2`. Reproducible install is therefore blocked.
- Some pages load `script.js` as a classic script although its first lines contain ES module `import`; those pages will fail to parse that script. `index.html`, `login.html`, and `my-recommendations.html` load it as a module.
- The frontend posts a recommendation request without a Firebase ID token, while the backend reads click history only after verifying a bearer token. The normal request cannot supply that history.
- AI output is treated as HTML and assigned with `innerHTML`, including when previous recommendations are displayed. Replace this with a validated structured response rendered as text/React elements.
- The registration profile path (`users/{uid}/user_profiles/{uid}`) differs from the path used for login counts and VIP display (`artifacts/default-app-id/users/{uid}/user_profiles/{uid}`). Audit Firestore rules before treating any of these as reliable.
- No application-owned tests, CI workflow, or verified production deployment are present. The existing Firebase project and Gemini account were not exercised during this review.
- A previous duplicate repository, `projectWeb-Ai-main`, held only the first commit of this repository; its source remains in this repository's history.

## Proposed product tracks

**Style advisor, first useful release:** a bilingual Hebrew/English, mobile-first preference form; a typed outfit recommendation (pieces, rationale, optional styling advice, and product/search references); and saved recommendations with explicit privacy controls. The model returns validated data, not HTML.

**Shopping discovery alongside the advisor:** link outfit pieces to clearly labeled external retailer searches. A real product feed may be added only when product data, imagery and merchant/source information are verifiable. A wishlist or shopping list may help users, but an in-site cart, order or checkout is not part of this product direction. Remove or clearly label current template checkout/payment claims.

Both tracks share a coherent visual system, accessible controls and responsive layouts. User identity is optional until the saved-look flow is defined.

## Proposed architecture (decision record pending product scope)

- **Web:** Next.js 16 App Router + React 19 + TypeScript + Tailwind, implemented in `apps/web`. This supports public pages and the interactive advisor in one application. The old site remains available in `img/` during the migration.
- **API:** a small typed backend with `POST /v1/recommendations`; validate request size and schema, verify Firebase ID tokens when identity is required, enforce per-user/IP limits, and return a stable response contract. Keep provider keys server-side. Select Node or Workers runtime only after validating deploy compatibility, including Firebase token verification.
- **Data:** evaluate existing Firebase Auth/Firestore before migrating user identities or saved recommendations. Define one canonical user path, ownership rules and a migration/read strategy for legacy paths. If product feeds are added, distinguish merchant-owned offers from AI-generated style suggestions. Never treat localStorage or AI text as authoritative price or stock. Do not silently rewrite production user data.
- **AI:** define a provider interface (`generateRecommendation(input) -> structuredRecommendation`) with adapters for the current Gemini account, local Ollama development, and an optional hosted free-tier provider. Pin an available model after checking account-specific limits. Use a hard per-request token/output bound, rate limiting, a daily usage ceiling, timeouts, and friendly failure states. Never enable billing or paid-plan upgrades automatically.
- **Security:** treat model output as untrusted data, do not render arbitrary HTML, validate links/fields and Firebase authorization, and keep browser/public configuration separate from secrets. Verify Firestore rules with emulator tests before shipping.
- **Quality:** add a reproducible dependency manifest and lockfile, lint/typecheck, unit tests for schema and link mapping, an integration test with a fake AI provider, and one browser journey from form to saved result. CI checks on pull requests.

## Free inference constraints

Free tiers are quotas, not an unlimited production SLA. Google's Gemini API has a free tier with project/model-specific limits visible in AI Studio; paid-tier activation requires billing. Cloudflare Workers AI currently documents a free daily allocation, with usage above it requiring a paid plan. Ollama runs a model locally without an API key but serving public users from the developer's Mac would introduce availability and network responsibilities. Compare these against actual expected traffic and account eligibility before selecting a production adapter.

Primary references checked on 2026-12-20:

- https://ai.google.dev/gemini-api/docs/get-started
- https://ai.google.dev/gemini-api/docs/pricing
- https://ai.google.dev/gemini-api/docs/rate-limits
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://docs.ollama.com/quickstart

## Delivery sequence

1. **Baseline:** document the current screens, identify real features versus template commerce copy, and make the legacy app installable for reproducible comparison. Keep `main` untouched.
2. **Product contract:** settle guest access, necessary personal inputs, target audience, whether the shop is a merchant or discovery catalog, and what recommendation/history data is stored.
3. **Advisor vertical slice:** implement one typed, mobile-first flow (form -> server-side AI adapter -> structured result -> optional save). Use a fake adapter in CI and one verified free provider in development.
4. **Shopping discovery slice:** connect recommendations to clearly labeled external search links. Introduce a product feed only if its source and usage rights are verified. Remove misleading checkout/payment affordances.
5. **Commerce boundary:** do not implement local orders or payments under the current outbound retailer model.
6. **Migration and release:** preserve Firebase identities and data; migrate or read legacy recommendation paths explicitly; deploy a zero-charge preview, test the actual provider within a bounded quota, verify auth/rules/accessibility, and plan production rollout.

## Decisions to make with the owner

- Which external retailers or markets should the first discovery links target, and is any affiliate relationship planned?
- Should guests receive recommendations, or must every user sign in?
- Should the first release preserve the existing Firebase user base and recommendations?
- Is a publicly accessible free-tier preview sufficient initially, and should the service stop when a free quota is exhausted?
- Which visual direction and target audience should guide the redesign?

Nothing in this draft authorizes deployment, billing, deletion of user data, or replacing `main`.
