# EchoMind Web

React + Vite mobile web app deployed on Cloudflare Pages.

## Architecture

- React SPA with Vite.
- API calls go through `src/lib/api.ts`.
- In local dev, Vite proxies `/api` to the Worker dev server target from `VITE_API_PROXY_TARGET`.
- In production, set `VITE_API_BASE_URL` only when the API is on a different origin.

## Commands

```bash
npm run dev
npm run build
npm run preview
```

## Rules

1. Do not import from `../server/` directly.
2. Keep mobile layout and safe-area behavior in mind.
3. Handle loading and error states for every network request.
4. Keep API paths under `/api/public/*` unless adding protected routes.
