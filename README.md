# Wayfinder

Wayfinder helps turn a few trip preferences into an editable day-by-day plan. It includes a deterministic demo, budget estimates by category, heuristic pacing checks, scoped day regeneration, and local save/revisit. All current place, hotel, and cost suggestions are synthetic and explicitly estimated. There is no connected AI, map, place-search, or booking service.

## Run locally

Requirements: Node.js 20.19+ (22.12+ also supported by Vite; this project was scaffolded with Node 24.13.0) and npm.

```sh
npm ci
npm run dev
```

On PowerShell, use `npm.cmd ci` and `npm.cmd run dev` if execution policy blocks the `npm.ps1` shim. Open the local URL Vite prints in the terminal. No API key or `.env` file is required. Trips are saved in the current browser's local storage; clearing browser storage removes them.

## Verify

```sh
npm test
npm run build
npm run lint
```

Tests use only synthetic data and make no network calls.

GitHub Actions runs the same test, production build, and lint commands on pushes and pull requests targeting `main`. The workflow is CI only; it does not deploy the app or request secrets.

## Deploy to GitHub Pages

The separate `.github/workflows/deploy-pages.yml` workflow builds and publishes `dist` on pushes to `main` and manual dispatch. Before the first run, a repository admin must open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow applies the repository base path during its build; local development remains rooted at `/`. If Pages is not enabled yet, the first deployment run will fail at the Pages setup step; enable the source above and rerun it. The site URL will appear in the successful run's `github-pages` environment. The app needs no backend or API key; the deploy job uses GitHub's short-lived token with scoped Pages permissions.

## How the demo works

- The trip form captures origin, destination, dates, length, party size, budget, interests, and special requirements.
- The itinerary is editable and can regenerate one selected day. Other days remain intact.
- The trip sanity check flags more than three stops in one day, several area clusters, and estimates above the stated budget. Route warnings are heuristics; confirm transfers with a live map.
- Each suggested cost and place detail is labeled as an estimate. The optional stay card is a synthetic area suggestion and does not identify a queried property. No current prices, ratings, hours, or travel times are live-verified.
- The AI and place search boundaries are defined in `src/trip.ts`; future providers must keep secrets server-side and preserve provenance.

## Project notes

See [requirements.md](requirements.md), [design.md](design.md), and [tasks.md](tasks.md) for the spec and ordered work plan. The requirements trace to the original brief and pre-build Understand artifact; the design and task files are later implementation traceability. See [AGENTS.md](AGENTS.md) for project guidance and [evidence/lifecycle.md](evidence/lifecycle.md) for stage evidence. The repository is public at [github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg). GitHub Pages deployment is configured, but the repository Pages source still needs to be enabled and a successful run verified before a live URL can be reported. The project skill is in `.agents/skills/wayfinder-trip-planner/SKILL.md` and can be invoked as `$wayfinder-trip-planner` for applicable Wayfinder tasks.
