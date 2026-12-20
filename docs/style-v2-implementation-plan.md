# Style V2 implementation plan

Status: active working plan on `development/style-v2`, 2026-12-20. Product direction confirmed by owner: style advice that leads to products on other stores. No owned inventory or in-site checkout in scope.

## Architecture decision for the first implementation

Use a **single Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS** web app in `apps/web`, with Node 24 and npm lockfile. The public editorial pages can render on the server; the interactive form is a client component. Later, a Next Route Handler can keep AI credentials off the browser. Keep modules small: UI/routes, validated request/response contracts, recommendation service, AI provider adapter, and (only when needed) a user-data repository. Do not add a separate backend service, database, or agent framework merely to prepare for hypothetical scale.

The current app's Firebase users and recommendations are **not migrated yet**. The old `img/` app stays as a reference until a tested migration exists. No extra subscription or automatic billing is part of this plan.

## Product experience

1. A visitor describes occasion, style, climate and preferred clothing search category.
2. The app returns a helpful outfit direction, a short explanation, and search terms for the individual pieces.
3. Each outbound search is clearly labeled with its retailer; the visitor chooses and purchases on that retailer's own site. No claim that we know live stock, price, fit, availability or shipping.
4. Optional later account features: save looks, compare previous ideas and refine preferences. Decide whether Firebase auth/data remain in use after reviewing real data and security rules.

## Milestones and acceptance

| Milestone | Deliverable | Done when |
| --- | --- | --- |
| 0 — Foundation (in progress) | New app, mobile-first Hebrew RTL shell, usable search discovery, documentation and CI | Clean install; lint, typecheck and build pass; old app unchanged |
| 1 — AI recommendation | Validated input and structured outfit response, provider interface with fake adapter for tests | One real free-tier adapter works on a bounded local request; failures and quota exhaustion are handled; no model HTML is rendered |
| 2 — Saved looks | Decide guest vs sign-in; Firebase rules and existing data audit | One user's looks are isolated; export/delete policy and legacy migration are explicit |
| 3 — Product discovery | Compare retailer query quality and optionally integrate a lawful product feed | Every displayed item/link has a defined source; no invented stock or prices |
| 4 — Preview/release | Review privacy, accessibility, mobile UX and runtime cost limits | Public preview without automatic paid upgrade; monitored errors and a tested rollback |

## AI and free usage

Start with a deterministic search helper; add AI only after a bounded server-side contract is implemented. Keep a provider port so the business logic is independent of one vendor. Candidates to evaluate with the actual account and expected traffic: Gemini free tier, a Cloudflare Workers AI free allocation, and Ollama for local experiments. Check current model availability, quotas, data-use terms and runtime compatibility before choosing. Keep API keys on the server, cap request/output size and daily usage, apply abuse limits and surface quota exhaustion honestly. The app must never enable a paid tier automatically.

## First code tasks after foundation

1. Record product language, target audience, design direction, and whether anonymous recommendations are allowed.
2. Add a validated `RecommendationRequest` and `RecommendationResult` contract and API route with a fake provider. The output contains typed clothing pieces, rationale and search terms, never HTML.
3. Add a bounded hosted provider adapter and test request with an explicit free-tier account; use local Ollama for optional experiments, not as an unplanned public production server.
4. Replace the deterministic discovery result with the AI result, preserving a clear no-AI fallback when a quota is exhausted.
5. Audit Firebase auth, Firestore rules and data before any migration; keep legacy reads explicit and idempotent.

This first commit contains no AI call, sign-in, database migration, deployment, merchant product feed, affiliate agreement, or payment system.
