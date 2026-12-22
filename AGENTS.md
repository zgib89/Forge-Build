# Forge-Build

Folio Forge wizard/export source of truth. Public builder also lives at [zacgibson.work/forge](https://zacgibson.work/forge/) (portfolio). Do not deploy this product through the wrong Worker.

## Architecture

pnpm workspace. Use **pnpm only** (`preinstall` rejects npm/yarn).

| Path | Package | Role |
|---|---|---|
| `artifacts/forge` | `@workspace/forge` | React 19 + Vite wizard, live preview, ZIP download |
| `artifacts/api-server` | `@workspace/api-server` | Express 5 export/preview API |
| `artifacts/mockup-sandbox` | `@workspace/mockup-sandbox` | Replit mockup sandbox (needs `PORT` and `BASE_PATH`) |
| `lib/api-spec` | `@workspace/api-spec` | OpenAPI spec + Orval codegen |
| `lib/api-zod` | `@workspace/api-zod` | Generated Zod types |
| `lib/api-client-react` | `@workspace/api-client-react` | Generated React Query client |
| `lib/db` | `@workspace/db` | Empty Drizzle/Postgres scaffold (`DATABASE_URL` required to import) |
| `scripts` | `@workspace/scripts` | Workspace helper scripts |

Wizard flow: identity → preset → palette → sections → projects. Presets: `editorial`, `minimalist`, `aurora`. Export builds a pinned Astro 6 project ZIP plus `DEPLOY.md`. The API can also deploy to Cloudflare Pages when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set — agents must not run that path.

`artifacts/forge` calls `/api/*`. Set `VITE_API_BASE` to the API origin in local/dev (see `.cursor/environment.json`). API requires `PORT`. Forge defaults `PORT` to `5173` and `BASE_PATH` to `/`.

No GitHub Actions workflows on `main`. Replit leftovers: `.replit`, `replit.md`, `scripts/post-merge.sh` (`pnpm --filter db push` — do not run unless a database is provisioned).

## Hard locks

- Never push to `main`/`master`. Never merge any PR. Never deploy. Never run `wrangler`.
- Never commit or print secrets (`.env*`, tokens, `CLOUDFLARE_*`, `DATABASE_URL` values).
- Work on a feature branch and open a PR for Zac Gibson's review.
- If a WESTFALL or Jotter manuscript appears, never edit it.
- Do not deploy this repo via the portfolio Worker (`zacgibsonwork`).

## Commands (verified)

```bash
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm --filter @workspace/forge run build
pnpm --filter @workspace/api-server run build
PORT=8081 BASE_PATH=/ pnpm run build
pnpm --filter @workspace/api-server run test:preview-snapshot
pnpm --filter @workspace/api-server run test:portfolio-build
PORT=8080 pnpm --filter @workspace/api-server run dev
PORT=5173 BASE_PATH=/ VITE_API_BASE=http://127.0.0.1:8080 pnpm --filter @workspace/forge run dev
```

Root `pnpm run build` fails unless `PORT` and `BASE_PATH` are set: `@workspace/mockup-sandbox` requires both even for `vite build`.

Health check: `GET http://127.0.0.1:8080/api/healthz` → `{"status":"ok"}`.

Optional (only when asked): `pnpm --filter @workspace/api-spec run codegen`.

## Proof gates

Before claiming a change works:

1. `pnpm run typecheck` passes.
2. Product builds pass: `pnpm --filter @workspace/forge run build` and `pnpm --filter @workspace/api-server run build`. Full workspace build needs `PORT=8081 BASE_PATH=/ pnpm run build`.
3. `test:preview-snapshot` passes (preview/export parity).
4. For export/template changes: `test:portfolio-build` passes (installs and builds generated Astro projects; needs network).
5. For UI/API behavior: hit `/api/healthz` and exercise the wizard against a running API. Do not deploy.

## Cursor Cloud

`.cursor/environment.json` installs with frozen lockfile and starts the API (`:8080`) and wizard (`:5173`).
