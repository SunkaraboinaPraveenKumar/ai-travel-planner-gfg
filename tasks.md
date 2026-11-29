# Wayfinder Build Tasks

## India breadth iteration (2026-11-29)

| Order | Task | Status | Evidence / notes |
| --- | --- | --- | --- |
| 1 | Add requirements/design for metro, sacred, heritage, coast, waterfall, and mountain coverage. | Done | `requirements.md`, `design.md` |
| 2 | Extend the destination registry and plans across those travel categories; categorize sample cards. | Done | 16 destination guides; eight metro hubs and six category filters in `src/trip.ts` and `src/App.tsx`. |
| 3 | Verify representative destination names and photo author/license metadata; add offline regression tests. | Done | Commons author/license/source entries documented in `evidence/india-sources.md`; 9 synthetic offline tests pass. |
| 4 | Run tests/build/lint and review app behavior. | Done | Tests, production build, lint pass; local preview inspected and metro filter exercised; see `evidence/lifecycle.md`. |
| 5 | Commit locally; push only after explicit approval. | Ready for local commit | Push remains gated on explicit user approval. |

## India-focused iteration (2026-11-29)

| Order | Task | Status | Evidence / notes |
| --- | --- | --- | --- |
| 1 | Define Indian destinations, photo attribution, map handoff, and saved-trip acceptance. | Done | `requirements.md`, `design.md` |
| 2 | Add deterministic destination-specific India fixtures, India defaults, featured samples, image attribution, Maps links, and full saved-trip browsing. | Done | `src/trip.ts`, `src/App.tsx`; four city fixtures; all saved trips displayed. |
| 3 | Add offline regression tests for destination templates, attribution metadata, Maps URLs, and scoped regeneration. | Done | `src/trip.test.ts`; 8 synthetic tests pass. |
| 4 | Run tests, build, lint, and review changes. | Done, partial visual review | Tests/build/lint pass; local preview inspected. Screenshot and mobile viewport review remain open. |
| 5 | Commit locally; obtain approval before publishing the update to the public repository. | Open | See publication gate in original user brief and `evidence/lifecycle.md`. |

## How to read this plan

Tasks are ordered by dependency: requirements before design, design before implementation, then verification and release. The checkboxes report current completion, not a claim that this file existed before the original build or that commits happened in this exact sequence. The original brief and pre-build [`UNDERSTAND.md`](UNDERSTAND.md) guided implementation; this task map records that work and what remains.

## Ordered implementation plan

| Order | Task | Status | Evidence / notes |
| --- | --- | --- | --- |
| 1 | Understand the traveler problem, users, assumptions, risks, and acceptance checks. | Done | [`UNDERSTAND.md`](UNDERSTAND.md); created before implementation. |
| 2 | Select a maintainable TypeScript stack and define provider, provenance, and safety boundaries. | Done | [`PLAN.md`](PLAN.md), `AGENTS.md`, `src/trip.ts`. |
| 3 | Implement trip intake for route, dates/duration, party size, budget, interests, and requirements. | Done | `src/App.tsx`; preferences are collected but not yet used to personalize the fixture. |
| 4 | Implement deterministic synthetic itinerary and optional stay suggestions. | Done | `mockPlannerProvider` in `src/trip.ts`; no external provider calls. |
| 5 | Add itinerary editing and selected-day regeneration that preserves the rest. | Done | `replaceTripDay`; regression test in `src/trip.test.ts`. |
| 6 | Add provenance, pacing checks, transfer cautions, and category budget comparison. | Done | `SourcedValue`, `sanityCheck`, cost lines; heuristics and estimates are labeled. |
| 7 | Add save/revisit behavior and privacy boundaries. | Done | Browser local storage; no accounts or transmission. |
| 8 | Add synthetic offline tests and repeatable local commands. | Done | 6 tests pass; build and lint pass. |
| 9 | Document operating guidance and Codex lifecycle evidence. | Done | `README.md`, `AGENTS.md`, `evidence/`. |
| 10 | Add automated CI for tests, build, and lint. | Done | `.github/workflows/ci.yml`; hosted runs passed. |
| 11 | Review browser rendering, mobile layout, and keyboard accessibility; capture screenshots. | Open | Not completed in the sandbox; required before marking Review fully complete. |
| 12 | Configure GitHub Pages deployment and verify the live URL. | Workflow configured; activation pending | `.github/workflows/deploy-pages.yml` builds and deploys `dist`; local build verified with the repo base path. Repository Pages is not enabled yet; a repo admin must set Settings → Pages → Source to GitHub Actions, then rerun the workflow and capture the URL. |

## Next-task rule

When extending Wayfinder, select the earliest open task, update its acceptance check and design decision before implementation, then add or update a synthetic test. Do not create a recurring Codex schedule from this file unless the user separately asks for a schedule and specifies its purpose and cadence.

