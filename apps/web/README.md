# Fit For You — Style V2 web app

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS. Requires Node 24 and npm.

```bash
cd apps/web
npm ci
npm run dev
```

The root page is `/`; `/discover` is a working deterministic search helper that opens outbound searches at ASOS and Amazon. Neither route claims to use AI or a real product catalog. No secrets, user accounts, or payment setup is required to run the app locally.

```bash
npm run lint
npm run format:check
npm run typecheck
npm run build
```

Core source lives in `src/app` (routes/layout) and `src/lib` (pure discovery logic). The previous static prototype remains at the repository root in `img/`; do not import its raw HTML into React or use its Firebase settings without reviewing the existing project and rules. The plan for an AI provider interface, authentication, and saved recommendations is in `../../docs/style-v2-implementation-plan.md`.
