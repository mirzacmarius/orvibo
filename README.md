# ORVIBO website

The ORVIBO smart-home site in Romanian and English, live at **https://www.orvibo.ro**.

It is a Next.js 14 app in a Bun + Turborepo monorepo that started from the
open-source [Create v1](https://github.com/get-convex/v1) starter kit. The starter's
parts the site never used (its dashboard app, Convex backend and email templates)
were removed in December 2026.

## What's in the repo

| Path                 | What it is                                                  | Used by the live site                              |
| -------------------- | ----------------------------------------------------------- | -------------------------------------------------- |
| `apps/web`           | The ORVIBO site: Next.js 14 App Router, Tailwind, shadcn/ui | Yes, this is the site                              |
| `packages/ui`        | Shared shadcn/ui components and Tailwind preset             | Yes                                                |
| `packages/analytics` | OpenPanel analytics provider                                | Only when `NEXT_PUBLIC_OPENPANEL_CLIENT_ID` is set |
| `packages/logger`    | Small logger used by `packages/analytics`                   | Indirectly                                         |
| `tooling/typescript` | Shared TypeScript configs                                   | Build tooling                                      |

## Getting started

You need [Bun](https://bun.sh) 1.4.5 (pinned in `package.json`, the same version
Vercel uses).

```bash
bun install
bun dev:web        # http://localhost:3001/en
```

The site needs no environment variables to build or run. Optional ones, set in
`apps/web/.env.local` locally and in the Vercel project for production:

| Variable                          | Purpose                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_ORVIBO_ASSETS_URL`   | Public URL of the R2 media bucket. When set, films (`.mp4`, …) load from it; pictures always come from the site itself. |
| `ORVIBO_ASSETS_ORIGIN`            | Same origin; Next.js rewrites media paths that are missing from `public/` to it.                                        |
| `NEXT_PUBLIC_OPENPANEL_CLIENT_ID` | OpenPanel client id. Analytics only loads when this is set.                                                             |

Without the two media variables, the videos that are too large for git are missing
locally. See "Media and the CDN" below.

## Checks

```bash
bun run lint                          # bun lint (.oxlintrc.json), the few Biome rules bun lint lacks (biome.jsonc), sherif
bun fmt                               # format every file (bun fmt --check only reports)
bun run typecheck                     # bun check (TypeScript 7) in every package that has a typecheck script
bunx turbo run build --filter=@v1/web # production build of the site
bun run ci:checks                     # CI's checks job: lint, typecheck and format check in parallel, every failure listed
bun run ci:build                      # CI's build job: the build, then bun check with the route types it generated
```

Git hooks come from `hk.pkl`, run by [hk](https://hk.jdx.dev): `brew install hk` once, and the next
`bun install` installs them (or run `hk install`). The pre-commit hook formats and lints the files a
commit stages and stages the fixes; the pre-push hook runs `bun run ci:checks`. Both take about a
second. `hk check` and `hk fix` run the same steps by hand.

CI is [heavy](https://github.com/pnkfluffy/heavy) on Marius's Mac, as for devize. Every 20 s (as
`.ci/setup-mac.sh` sets it up) it tests each open pull request into `main` (merged into `main`) with the checks of `.ci/factory.json`
(`checks`: lint, typecheck and format; `build`), and posts the commit status `ci-cd/gate` on the PR's head. It runs only the
PRs that Marius's login opened and pushed, never forks. Running it costs nothing, but it runs only while
the Mac is awake: a `pending` that lasts means the Mac sleeps or is off. A failed check is final:
`"failRetries": 0` in the factory turns off heavy's one retry, so a check that fails only sometimes
shows up as a red gate to fix, not as a pass "on retry".

`bun lint` exists only in Bun's canary builds so far, so `lint:code` runs one pinned canary with
`bunx bun@1.4.5-canary.20261210.1 lint`; everything else uses the Bun in `packageManager`. Every rule
category is on in `.oxlintrc.json`, plus the rules that need types; a rule turned off there says why,
and a line that breaks a rule on purpose carries an `eslint-disable-next-line <rule> -- <reason>` comment.

The `build` check runs `.ci/build.ts`, which builds in a kept folder per host
(`~/.cache/orvibo-ci/slot-0` and `slot-1`, about 1.5 GB each) so that Next's webpack cache from the
previous build is warm. It copies only files whose content changed, and reinstalls `node_modules`
whenever `bun.lock` or a `package.json` changed. Deleting that folder is always safe: the next build
is just cold.

Every CI step has a time budget, and a step over its budget fails even when it passed, so CI cannot
get much slower without anyone noticing (`.ci/run.ts`; the log prints each step's time against its
budget). The checks job runs its install (15 s) and `ci:checks` (20 s) through `.ci/budget.ts`. The
build job has 15 s for its setup (slot, copy, install) and 120 s for the build on a cache hit; a cache
miss (a dependency change, a slot's first build, or no free slot) gets 60 s and 300 s. The budgets fit
the iMac while it is busy, since heavy's hosts also run everything else on Marius's machines: on an
idle iMac a warm build takes about 35 s, and `ci:checks` took over 5 s while the Mac was full. When a
budget fails, find what got slower and fix that. heavy posts the failing log, the host and the time
in a "Heavy gate" comment on the PR. Raise a budget only on purpose, in a change of its own.

To make a Mac the CI machine, turn on Remote Login (System Settings → General → Sharing), then run
`sh .ci/setup-mac.sh` from an up-to-date checkout of `main`. Run it again after `packageManager` in
`package.json` moves to another Bun, since heavy runs only that exact Bun. Heavy can send a check to any
of its hosts (Marius's Mac and iMac), so each one needs that Bun, with a `bunx` link next to it, in
`~/compute-router.noindex/bun/v<version>/bin`; the script installs it only on the Mac it runs on.

## How the site is put together

- **Routes** live under `apps/web/src/app/[locale]`. The locales are `ro` (the
  default) and `en`, set in `apps/web/src/lib/orvibo/i18n.ts`. `src/middleware.ts`
  redirects `/` and any path without a locale prefix to `/ro/...`, and maps legacy
  orvibo.com `*.html` URLs and the old company page paths to the new ones.
- **Copy** lives in `apps/web/src/app/[locale]/dictionaries/ro.json` and `en.json`.
  Read it with `getDictionary`, `getPageCopy`, `getCompanyPageCopy` and
  `getProductCopy` from `dictionaries.ts`. The header, footer and the new-look
  pages read `dictionaries/site.<locale>.json` through `getSiteCopy()`.
- **Product pages** are registered in `apps/web/src/lib/orvibo/products/registry.ts`.
  Products the menus already link to but that have no page yet are listed in
  `products/upcoming.ts` and show a "coming soon" page. Any other product slug
  returns 404. When you build a product page, add it to the registry and remove it
  from `upcoming.ts`.
- **Placeholder pages.** Routes without real content render `OrviboPageShell`'s
  "coming soon" card, are marked `noindex` with `PLACEHOLDER_ROBOTS` and are left
  out of `app/sitemap.ts`. When a page gets real content, drop the robots setting
  and add the route to the sitemap.
- **Site URL** for metadata, `robots.txt` and the sitemap is `SITE_URL` in
  `apps/web/src/lib/orvibo/site.ts`.
- **Social images and icons** are file-based metadata in `apps/web/src/app`:
  `opengraph-image.jpg`, `twitter-image.jpg`, `favicon.ico`, `icon.png` and
  `apple-icon.png`.

## Media and the CDN

Most images and videos are committed under `apps/web/public` (about 360 MB). The
same files, plus the videos over GitHub's 100 MB limit, are hosted on the
Cloudflare R2 bucket `orvibo-assets`. In production `NEXT_PUBLIC_ORVIBO_ASSETS_URL`
points film URLs at R2 (free egress for the big files). Pictures are served by
Vercel from `public/` on the site's own domain: the r2.dev address is rate
limited (it answers 429 to bursts of parallel requests), speaks only HTTP/1.1
and sends no cache headers. `next.config.mjs` gives the media folders a week of
browser cache, and its rewrites fetch any file that is only on R2 (the films
too large for git) through the site.

The `orvibo:*` scripts in the root `package.json` manage this:

- `bun run orvibo:upload-r2` uploads `public/` media to R2 (dry run with
  `orvibo:upload-r2:dry`), and `bun run orvibo:verify-r2` checks them.

The R2 setup steps and credentials are described in `apps/web/.env.example`.

## Deployment

Vercel deploys the site from this repository:

- The Vercel project's Root Directory is `apps/web`, and its build command comes
  from `apps/web/vercel.json` (`cd ../.. && turbo run build --filter=@v1/web`).
- Pushes to `main` deploy to production at www.orvibo.ro. Other branches get
  preview deployments.
- Turborepo runs in strict env mode, so a build only sees the variables declared in
  `turbo.json`, `NEXT_PUBLIC_*` variables and a few system ones.

## License

`LICENSE.md` covers the starter-kit code. It does not cover the ORVIBO brand,
product copy or media in `apps/web`.
