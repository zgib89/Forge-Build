# Forge-Build

A pnpm workspace monorepo for **Forge** — a web app that generates a downloadable,
static personal-portfolio site from a guided wizard. A visitor fills in identity,
picks a preset and palette, toggles sections and projects, watches a live preview,
and exports a ready-to-host site as a ZIP (with optional one-click Cloudflare Pages
deploy when the server is configured for it).

This repository holds the generator itself, not the portfolios it produces.

> Status: work in progress. The wizard, live preview, ZIP export, and Cloudflare
> deploy paths are implemented. The email-capture endpoint currently only logs that
> an address was captured (no email is sent), and the shared database package is a
> scaffold with no tables defined yet.

## What's in here

The repo is a [pnpm workspace](https://pnpm.io/workspaces) split into `artifacts/`
(deployable apps) and `lib/` (shared internal packages).

### Apps (`artifacts/`)

| Package | Description |
| --- | --- |
| `@workspace/forge` | The wizard frontend — a React 19 + Vite single-page app (routing via `wouter`). Walks the user through identity → preset → palette → sections → projects → export, renders a live preview, and can build a ZIP client-side or call the API server. |
| `@workspace/api-server` | An Express 5 API server that validates wizard state (Zod), renders preview HTML, builds the portfolio ZIP (JSZip + Handlebars templates), checks domain availability via RDAP, and deploys static sites to Cloudflare Pages. |
| `@workspace/mockup-sandbox` | A standalone Vite app for previewing UI mockup components in isolation. |

### Shared libraries (`lib/`)

| Package | Description |
| --- | --- |
| `@workspace/api-spec` | The OpenAPI 3.1 specification (`openapi.yaml`) and the Orval config that generates the client and Zod packages from it. |
| `@workspace/api-client-react` | Generated TanStack Query hooks and a typed fetch wrapper for the API. |
| `@workspace/api-zod` | Generated Zod schemas for API request/response validation. |
| `@workspace/db` | Drizzle ORM + `node-postgres` setup. Currently a scaffold — `src/schema/index.ts` defines no tables yet. |
| `@workspace/scripts` | Small workspace utility scripts. |

The three currently implemented portfolio presets are **editorial**, **minimalist**,
and **aurora** (see `artifacts/api-server/src/forge/templates/`).

## Tech stack

- **Language:** TypeScript 5.9
- **Runtime:** Node.js 24
- **Package manager:** pnpm (workspaces); `pnpm-lock.yaml` is committed
- **Frontend:** React 19, Vite 7, Tailwind CSS v4, Radix UI / shadcn-style components, `wouter`, Zustand, React Hook Form
- **API server:** Express 5, Zod, Handlebars, JSZip, Pino
- **Database:** PostgreSQL via Drizzle ORM (`node-postgres`)
- **API codegen:** Orval, from the OpenAPI spec
- **Build:** esbuild (API server bundle), Vite (frontends)

## Layout

```
.
├── artifacts/
│   ├── api-server/        # Express 5 API (preview, ZIP export, Cloudflare deploy)
│   ├── forge/             # React + Vite wizard frontend
│   └── mockup-sandbox/    # Vite app for previewing mockup components
├── lib/
│   ├── api-spec/          # OpenAPI spec + Orval codegen config
│   ├── api-client-react/  # Generated TanStack Query hooks
│   ├── api-zod/           # Generated Zod schemas
│   ├── db/                # Drizzle ORM setup (schema scaffold)
│   └── scripts/           # Workspace utility scripts
├── scripts/               # @workspace/scripts package
├── attached_assets/       # Product spec and design reference
├── pnpm-workspace.yaml
├── package.json
└── tsconfig.base.json
```

## Setup

Requires Node.js 24 and pnpm. This repo enforces pnpm — installing with npm or yarn
will fail by design (see the `preinstall` script in `package.json`).

```bash
pnpm install
```

## Commands

Run from the repository root.

| Command | What it does |
| --- | --- |
| `pnpm run typecheck` | Type-check every package across the workspace. |
| `pnpm run build` | Type-check, then run each package's `build` script. |
| `pnpm --filter @workspace/forge run dev` | Start the wizard frontend (Vite dev server). |
| `pnpm --filter @workspace/api-server run dev` | Build and start the API server. Requires `PORT` to be set. |
| `pnpm --filter @workspace/mockup-sandbox run dev` | Start the mockup sandbox app. |
| `pnpm --filter @workspace/api-spec run codegen` | Regenerate the API client and Zod schemas from the OpenAPI spec. |
| `pnpm --filter @workspace/db run push` | Push the Drizzle schema to the database (requires `DATABASE_URL`). |

The API server also has snapshot test scripts:

```bash
pnpm --filter @workspace/api-server run test:portfolio-build
pnpm --filter @workspace/api-server run test:preview-snapshot
```

There is no repository-wide `test` script.

## Environment variables

These are read from the environment at runtime — none are committed.

| Variable | Used by | Required | Purpose |
| --- | --- | --- | --- |
| `PORT` | api-server | Yes | Port the API server listens on. |
| `DATABASE_URL` | db | When using the DB | PostgreSQL connection string. |
| `CLOUDFLARE_API_TOKEN` | api-server | For deploy feature | Cloudflare API token for Pages deploys. |
| `CLOUDFLARE_ACCOUNT_ID` | api-server | For deploy feature | Cloudflare account ID. |
| `VITE_API_BASE` | forge | No | Base URL of the API server (defaults to same origin). |

When the Cloudflare variables are absent, the deploy endpoint reports the feature
as not configured rather than failing.

## License

[MIT](./LICENSE) © Zac Gibson
</content>
</invoke>
