# Codex Evidence Pack — lifecycle

Project: Wayfinder, a new independent project in this workspace. Evidence reflects work completed here only; no files or Git history were read from or copied from the separate existing project.

## 1. Understand — complete

- **Artifact:** [`UNDERSTAND.md`](../UNDERSTAND.md)
- **Evidence:** problem, traveler/user, assumptions, risks, acceptance checks, and a four-week plan documented before implementation.

## 2. Plan — complete, with later spec traceability

- **Original artifacts:** [`UNDERSTAND.md`](../UNDERSTAND.md) was written before implementation; stack selection was made before scaffolding. [`PLAN.md`](../PLAN.md) records the stack and implementation approach.
- **Traceability artifacts:** [`requirements.md`](../requirements.md), [`design.md`](../design.md), and [`tasks.md`](../tasks.md) formalize the original brief, as-built design, and dependency-ordered task sequence. These three files were added after the original build; they do not claim to have guided it as documents.
- **Evidence:** React + TypeScript + Vite selected after inspecting this folder/toolchain and checking official Vite/React documentation; provider boundaries, domain model, confidence labels, and heuristic checks recorded.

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

- **Artifacts:** [`requirements.md`](../requirements.md), [`design.md`](../design.md), [`tasks.md`](../tasks.md), [`README.md`](../README.md), [`AGENTS.md`](../AGENTS.md), this evidence pack.
- **Evidence:** setup/test instructions, ordered task dependencies, module/command guidance, synthetic-data rule, provenance expectations, and publishing gate documented. Added the repository-local skill `.agents/skills/wayfinder-trip-planner/SKILL.md` for future work on provider boundaries, provenance, sanity checks, and scoped regeneration. Final command results recorded above.

## 7. Ship — source published; deployment pending

- **Repository:** [github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg). The user supplied the target after the approval request; it had no refs before publishing. The clean `main` history was pushed and remote refs verified at `c13e0ac` before this evidence update.
- **Runnable path:** setup and run instructions are in `README.md`; `npm.cmd run build` succeeded locally. A Vite preview process could not be reached from a follow-up local HTTP request in this sandbox, so a served-page smoke check remains open.
- **Deployment:** no website or live URL has been deployed. A deploy target/service has not been chosen or approved; do not claim a live URL.

## 8. Automate — GitHub Actions CI configured

- **Artifacts:** `.github/workflows/ci.yml` plus npm scripts for `test`, `build`, `lint`, `dev`, and `preview`.
- **Behavior:** CI runs the offline tests, production build, and lint on pushes and pull requests to `main`, with a manual workflow dispatch option. Action versions are pinned to immutable official release commits; permissions are read-only. It does not deploy, use secrets, or run on a schedule.
- **Evidence:** local `npm.cmd test`, `npm.cmd run build`, and `npm.cmd run lint` previously passed. Hosted runs completed successfully: [46244619282](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg/actions/runs/46244619282) and [46244769890](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg/actions/runs/46244769890), both `push` events with `success` conclusions.

## Evidence integrity notes

- Default provider fixtures are synthetic; tests do not call external APIs.
- No API-backed value is marked verified. A `verified` state exists in the type contract for a future source-backed response, but the demo does not use it.
- Model/reasoning visibility is recorded in [`models-and-effort.md`](models-and-effort.md); unknown means the UI did not expose the value.

## Publication record

- Source was pushed to the user-provided public GitHub target. The `main` branch contains the Understand, implementation, and documentation commits.
- No credentials or real travel records were committed. `.env`, `node_modules`, and `dist` are ignored.
- A live deployment remains undone.
