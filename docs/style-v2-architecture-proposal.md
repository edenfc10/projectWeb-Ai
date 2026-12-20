# Style Advisor V2: baseline and architecture proposal

Status: DRAFT for product review. Source: `main` at `e2b462571ba80b2ef2779c39876f66de129c9854` (2026-12-20). Work branch: `development/style-v2`.

## Product boundary

Fit For You in this repository is an AI-assisted clothing/style advisor. The separate `Fit-For-You` training-coach repository is a different product. Keep this repository's current screens and assets as reference while the replacement is built incrementally.

The verified working *intent* is: choose preferences, receive a personal outfit recommendation, explore shopping search links, sign in, and revisit saved recommendations. The presence of a shop, cart, payment badges, and checkout button does not establish a working commerce business. Do not promise checkout, shipping, payment, or inventory until a real product decision and implementation support them.

## Evidence from the current repository

- Frontend: static HTML/CSS and a large `img/script.js`; Firebase Auth/Firestore imports are loaded from a CDN. The frontend calls `http://localhost:3000/api/recommendation`.
- Backend: `img/backend-server/server.js` uses Express, Firebase Admin, and `@google/generative-ai`. It has no tracked backend `package.json`; the root manifest lists only `mysql2`. Reproducible install is therefore blocked.
- Some pages load `script.js` as a classic script although its first lines contain ES module `import`; those pages will fail to parse that script. `index.html`, `login.html`, and `my-recommendations.html` load it as a module.
- The frontend posts a recommendation request without a Firebase ID token, while the backend reads click history only after verifying a bearer token. The normal request cannot supply that history.
- AI output is treated as HTML and assigned with `innerHTML`, including when previous recommendations are displayed. Replace this with a validated structured response rendered as text/React elements.
- The registration profile path (`users/{uid}/user_profiles/{uid}`) differs from the path used for login counts and VIP display (`artifacts/default-app-id/users/{uid}/user_profiles/{uid}`). Audit Firestore rules before treating any of these as reliable.
- No application-owned tests, CI workflow, or verified production deployment are present. The existing Firebase project and Gemini account were not exercised during this review.
- A previous duplicate repository, `projectWeb-Ai-main`, held only the first commit of this repository; its source remains in this repository's history.

## Proposed initial product

1. A bilingual Hebrew/English, mobile-first outfit recommendation form with explicit input validation.
2. A typed recommendation object: outfit pieces, short rationale, optional styling advice, and search terms. The model returns JSON; the UI builds links from URL-encoded terms.
3. Saved recommendations for signed-in users, with explicit privacy and deletion controls. Decide whether guest use is allowed before implementing auth gating.
4. External retailer links only. No checkout or payment flow in the first release.
5. A coherent visual system with accessible controls and responsive layouts. Reuse assets only after checking relevance, attribution, and performance.

## Proposed architecture (decision record pending product scope)

- **Web:** Vite + React + TypeScript, React Router, Tailwind, and form/schema validation. This is a proposed fit for the interactive advisor. Reconsider Next.js if public, search-indexed editorial/catalog pages are a primary goal; do not migrate simply to increase framework count.
- **API:** a small typed backend with `POST /v1/recommendations`; validate request size and schema, verify Firebase ID tokens when identity is required, enforce per-user/IP limits, and return a stable response contract. Keep provider keys server-side. Select Node or Workers runtime only after validating deploy compatibility, including Firebase token verification.
- **Data:** keep Firebase Auth/Firestore during the first migration so existing user identities and saved data can be preserved. Define one canonical user path, ownership rules, a migration/read strategy for legacy paths, and a small repository interface. Do not silently rewrite production user data.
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
2. **Product contract:** settle guest access, which personal inputs are necessary, whether shopping/catalog is real, and what recommendation/history data is stored.
3. **Vertical slice:** implement one typed, mobile-first flow (form -> server-side AI adapter -> structured result -> optional save) in the new stack. Use a fake adapter in CI and one verified free provider in development.
4. **Migration:** preserve Firebase identities and data; migrate or read legacy recommendation paths explicitly; replace legacy pages only after the new flow works.
5. **Release:** deploy a preview within a zero-charge configuration, exercise the real provider with a bounded test, verify authentication/rules and accessibility, then plan production rollout.

## Decisions to make with the owner

- Is this a styling recommendation product with outbound retailer links, or a real shop with inventory and checkout?
- Should guests receive recommendations, or must every user sign in?
- Should the first release preserve the existing Firebase user base and recommendations?
- Is a publicly accessible free-tier preview sufficient initially, and should the service stop when a free quota is exhausted?
- Which visual direction and target audience should guide the redesign?

Nothing in this draft authorizes deployment, billing, deletion of user data, or replacing `main`.