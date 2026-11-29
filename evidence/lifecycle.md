# Codex Evidence Pack — lifecycle

Project: Wayfinder, a new independent project in this workspace. Evidence reflects work completed here only; no files or Git history were read from or copied from the separate existing project.

## 1. Understand — complete

- **Artifact:** [`UNDERSTAND.md`](../UNDERSTAND.md)
- **Evidence:** problem, traveler/user, assumptions, risks, acceptance checks, and a four-week plan documented before implementation.

## 2. Plan — complete

- **Artifact:** [`PLAN.md`](../PLAN.md)
- **Evidence:** React + TypeScript + Vite selected after inspecting this folder/toolchain and checking official Vite/React documentation; provider boundaries, domain model, confidence labels, and heuristic checks specified.

## 3. Build — complete

- **Artifacts:** `src/App.tsx`, `src/trip.ts`, `src/App.css`, `src/index.css`, `index.html`.
- **Evidence:** responsive trip intake, deterministic synthetic plan, day editing and scoped refresh, local saving/revisit, estimated budget breakdown, confidence/source labels, and heuristic sanity check implemented. A different destination gets generic suggestions rather than Lisbon-specific places. The production build succeeds.

## 4. Test — complete

- **Artifact:** `src/trip.test.ts`; command: `npm test`.
- **Evidence:** `npm.cmd test` — 6 tests passed, 1 test file passed. Coverage: provider output/provenance, non-Lisbon fallback, stop/area warnings, budget overrun, and preserving other days on regeneration. No tests make network requests.

## 5. Review — partial

- **Completed:** source-level review found and fixed the non-Lisbon destination mismatch; added a regression test. Reviewed confidence labels, qualitative-only travel warnings, local-only storage, and absence of API calls. `npm.cmd run build` succeeds and `npm.cmd run lint` succeeds.
- **Pending:** live browser/viewport review and screenshot capture. A local Vite preview printed its URL, but the process was not reachable from a follow-up request in this environment; no rendered-page inspection or HTTP smoke result is claimed.

## 6. Document — complete

- **Artifacts:** [`README.md`](../README.md), [`AGENTS.md`](../AGENTS.md), this evidence pack.
- **Evidence:** setup/test instructions, module/command guidance, synthetic-data rule, provenance expectations, and publishing gate documented. Final command results recorded above.

## 7. Ship — local release ready; public ship approval gated

- **Current state:** `npm.cmd run build` generated a successful local production build. The documented run paths are `npm run dev` and `npm run preview`, but serving the build was not validated in this sandbox. No GitHub remote, public repository, published website, or deployment exists.
- **Next:** present concrete repository and release state and ask the user before public publishing/deployment. Do not claim a live URL until one exists.

## 8. Automate — local commands complete

- **Artifacts:** npm scripts for `test`, `build`, `lint`, `dev`, and `preview`; `AGENTS.md` documents repeatable commands.
- **Evidence:** `npm.cmd test`, `npm.cmd run build`, and `npm.cmd run lint` were run successfully. No recurring or hosted automation is enabled. A hosted workflow would require publication context and user review.

## Evidence integrity notes

- Default provider fixtures are synthetic; tests do not call external APIs.
- No API-backed value is marked verified. A `verified` state exists in the type contract for a future source-backed response, but the demo does not use it.
- Model/reasoning visibility is recorded in [`models-and-effort.md`](models-and-effort.md); unknown means the UI did not expose the value.
