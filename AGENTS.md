# Wayfinder agent guidance

## Stack and modules

- React 19 + TypeScript 7 + Vite 8.4; browser-only single-page app.
- `src/App.tsx` owns the responsive trip-planning UI, editing state, and local saved-trip workflow.
- `src/trip.ts` owns domain types, provider interfaces, deterministic synthetic providers, budget math, sanity heuristics, and immutable day replacement.
- `src/trip.test.ts` tests the offline provider and planning logic using Vitest and synthetic fixtures only.
- `.agents/skills/wayfinder-trip-planner/SKILL.md` carries Wayfinder-specific guidance for future trip-planning changes; invoke it with `$wayfinder-trip-planner` when applicable.
- `src/App.css` and `src/index.css` contain the presentation layer. Keep the interface responsive and keyboard accessible.
- No server or external provider integration exists yet. Any future AI/place-search adapter must implement the small interfaces in `src/trip.ts`; keep credentials in a server-side service and never put secrets in browser code.
- Curated India destination metadata/categories/aliases, Commons image credits/license links, and Google Maps search URL generation live in `src/trip.ts`; `src/App.tsx` filters sample cards by category. Image URLs are externally hosted and Maps links are search handoffs, not route results. Photo and place references are documented in `evidence/india-sources.md`.

## Commands

Run from the repository root:

- Install: `npm ci` (PowerShell users can run `npm.cmd ci` if script execution blocks `npm.ps1`.)
- Development: `npm run dev` / `npm.cmd run dev`
- Production build and TypeScript check: `npm run build` / `npm.cmd run build`
- Offline tests: `npm test` / `npm.cmd test`
- Lint: `npm run lint` / `npm.cmd run lint`
- Preview production build: `npm run preview` / `npm.cmd run preview`

GitHub Actions CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm test`, `npm run build`, and `npm run lint` on pushes and pull requests to `main`; it has read-only repository permission. The separate Pages workflow builds/tests/lints and deploys on pushes to `main` or manual dispatch. It uses `PAGES_BASE_PATH=/ai-travel-planner-gfg/` only for the Pages build. GitHub Pages must be enabled in repository Settings → Pages with source GitHub Actions before the first deploy. No API keys or stored secret values are used; the deploy job receives only scoped GitHub Pages and OIDC token permissions. It does not run on a schedule.

## Spec-driven changes

- For new product work, start with `requirements.md`, then update `design.md`, and break implementation into ordered dependencies in `tasks.md` before editing code.
- Select the earliest open task in `tasks.md`; keep its acceptance check and design decision current as work changes.
- Preserve the provenance note in these files: they formalize the original brief and as-built project after the initial implementation; do not claim they were authored before the original build.

## Project safety rules

- Use synthetic fixtures only. Tests and the default demo must never call external APIs.
- Never claim data is verified unless a connected source returned it. Preserve source and confidence (`verified`, `estimated`, `unavailable`) with each factual value; demo values are estimates.
- Never invent precise travel times, opening hours, ratings, or live prices. Qualitative route cautions are heuristics, not map results.
- Curated place names are demo suggestions, not source-verified venue status. Show Commons author and license attribution with destination imagery. Never call a Maps search link verified routing.
- Keep destination matching token-based and test ambiguous inputs. Preserve category tags and city/state context for curated India fixtures.
- Keep user-entered trip details in browser storage for this demo. Do not transmit, log, or commit them. Do not add analytics or real user fixtures.
- Do not read or copy files, assets, data, Git history, configuration, credentials, or dependencies from the prior local project. Work only in this new repository.
- `.env.example` is placeholders only. Do not commit `.env`, `.env.local`, API keys, access tokens, or other credentials.
- Keep saved-trip regeneration scoped to the selected day. Update `replaceTripDay` or add tests before changing that behavior.
- Do not publish, deploy, create paid accounts/services, or enable recurring automation without the user's approval.
