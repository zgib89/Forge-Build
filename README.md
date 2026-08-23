# Forge

> **Estate note:** [Folio Forge](https://zacgibson.work/forge/) · Portfolio Apps/Sites: [zacgibson.work/sites](https://zacgibson.work/sites)
> This repo is the wizard/export SoT; the public builder surface is also hosted under portfolio `/forge`.
> **Do not deploy** via the wrong Worker — portfolio hosts the public face from `zacgibsonwork`.


A web app that builds you a real, deployable Astro 6 portfolio. Walk a short wizard, preview as you go, and download a complete project as a zip. For people who want to own their site's code, not rent a template.

<!-- ![demo](.github/assets/demo.png) — Zac adds image -->

<!-- Badges are dynamic shields.io; last-commit only renders once data is available. -->
![last commit](https://img.shields.io/github/last-commit/zgib89/Forge-Build)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![license](https://img.shields.io/badge/license-TBD-lightgrey)

## Why

Most portfolio "builders" hand you a hosted page you can never really leave. Forge does the opposite: you pick identity, preset, palette, sections, and projects, and it exports a complete Astro 6 project plus a `DEPLOY.md` with copy-paste Cloudflare commands. You own the code and deploy it yourself. I built it as a brand asset for zacgibson.work, so the output bar is "would I ship this for myself."

## Features

| Feature | What it does |
|---|---|
| 5-step wizard | Identity → preset → palette → sections → projects |
| Live preview | See the site render in an iframe as you make choices |
| Real export | Downloads a complete, pinned Astro 6 project as a zip |
| Deploy guide | Generated `DEPLOY.md` with Cloudflare Workers commands |
| Not a SaaS | No hosted account, no subdomain lock-in — the code is yours |

## Quick start

pnpm workspace. The wizard app is `artifacts/forge`; the export API is `artifacts/api-server`.

```bash
pnpm install
pnpm --filter @workspace/forge run dev    # run the wizard app
pnpm run build                            # typecheck + build all packages
```

## Stack

```
wizard     React · Vite · Tailwind · Radix UI · zustand · jszip · Zod
api        Express (export service)
output     Astro 6 projects → Cloudflare Workers
tooling    pnpm workspaces · TypeScript
```

## License

License: TBD — Zac's call
