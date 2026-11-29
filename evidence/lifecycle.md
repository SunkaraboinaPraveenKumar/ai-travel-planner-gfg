# Codex Evidence Pack — lifecycle

Project: Wayfinder, a new independent project in this workspace. Evidence reflects work completed here only; no files or Git history were read from or copied from the separate existing project.

## India destination breadth iteration (2026-11-29)

- **Understand / Plan:** the follow-up request was translated into explicit categories in `requirements.md` and `design.md`, with ordered work in `tasks.md` before this iteration's implementation.
- **Build:** expanded the sample catalog to 16 Indian destination guides: Jaipur, Agra, Varanasi, Mumbai, Delhi, Hyderabad, Chennai, Goa, Amritsar, Shillong/Sohra, Dharamshala, Bengaluru/Bangalore, Kolkata, Ahmedabad, Pune, and Tirupati. Added eight metro hubs; sacred, heritage/architecture, coast, waterfalls, and mountains/nature classifications; corresponding deterministic sample itineraries; and licensed Commons photos with author/license/source references in `evidence/india-sources.md`.
- **Test:** `npm.cmd test` passed (9 tests, 1 file); `npm.cmd run build` passed with Vite 8.4.0; `npm.cmd run lint` passed. The tests use local synthetic fixtures and make no external API calls. The initial sandbox command hit a Windows `EPERM` resolving Vite in `node_modules`; rerunning test/build with filesystem access succeeded.
- **Review:** inspected the local Vite preview. Confirmed all 13 destination cards and category labels render, and selecting Metro cities filters to Delhi, Mumbai, Hyderabad, Chennai, Bengaluru, and Kolkata. The Jaipur sample image and attribution rendered. No mobile viewport review or screenshot artifact is claimed for this iteration.
- **Document:** updated `requirements.md`, `design.md`, `tasks.md`, `README.md`, `AGENTS.md`, and the repository-local Wayfinder skill. Source attribution inventory is `evidence/india-sources.md`.
- **Ship:** this breadth update is local only and has not been pushed or deployed. The current public repository and Pages deployment still reflect the remote state. The local branch currently includes the earlier India commit `049de0d` plus this iteration; publish only after showing the final commit/release state and receiving approval.
- **Automate:** existing CI and Pages workflows are unchanged. Their configured push behavior means approval to publish will also trigger the repository's existing automation; no new recurring task or third-party service was added.

## India-focused iteration (2026-11-29)

- **Understand / Plan:** updated `requirements.md`, `design.md`, and the ordered iteration tasks before implementation.
- **Build:** added deterministic Jaipur, Agra, Varanasi, and Mumbai demo plans; INR synthetic category allowances; Commons photos with named author/license and source links; encoded Google Maps search handoffs; and untruncated browser-local saved trip browsing. Samples are never falsely inserted as saved trips.
- **Test:** expanded synthetic-only unit coverage for India destination mappings, photo attribution metadata, and map URL encoding. Latest result: 8 tests passed, 1 file passed; production build succeeded; lint succeeded.
- **Review:** inspected the local Vite preview's rendered accessibility content. It showed the Jaipur plan, sample cards, INR totals, source-credit link, and Maps links. Screenshot capture and a mobile viewport pass remain open; this is not claimed as full visual/accessibility review.
- **Document:** updated README, AGENTS guidance, and the Wayfinder skill with the new destination, attribution, map-link, and unavailable-price rules.
- **Ship:** the current Pages site is https://sunkaraboinapraveenkumar.github.io/ai-travel-planner-gfg/. The India iteration is prepared locally; it has not been pushed or deployed in this iteration. Await explicit approval before publishing this update.
- **Automate:** existing CI and Pages workflows remain unchanged. CI runs tests/build/lint on push and pull request; Pages deploys on push to main. No recurring schedule was added.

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

## 7. Ship — deployment workflow prepared; Pages activation pending

- **Repository:** [github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg). The user supplied the target after the approval request; it had no refs before publishing. The clean `main` history was pushed and remote refs verified at `c13e0ac` before this evidence update.
- **Runnable path:** setup and run instructions are in `README.md`; `npm.cmd run build` succeeds. With `PAGES_BASE_PATH=/ai-travel-planner-gfg/`, the generated script and stylesheet URLs correctly include the repository path. A Vite preview process could not be reached from a follow-up local HTTP request in this sandbox, so a served-page smoke check remains open.
- **Deployment:** `.github/workflows/deploy-pages.yml` is configured for `main` pushes and manual dispatch. A read-only Pages API check returned 404 before setup, so a repository admin must select **Settings → Pages → Build and deployment → Source → GitHub Actions**. The deployment workflow may fail until this one-time setting is enabled. No live URL is claimed yet.

## 8. Automate — CI and Pages workflows configured

- **Artifacts:** `.github/workflows/ci.yml`, `.github/workflows/deploy-pages.yml`, and npm scripts for `test`, `build`, `lint`, `dev`, and `preview`.
- **Behavior:** CI runs offline tests, build, and lint on pushes and pull requests to `main`. The Pages workflow runs tests and lint, builds with the Pages base path, uploads `dist`, and deploys on `main` pushes or manual dispatch. Action versions are pinned to immutable official release commits. Build has read-only contents/pages-read permissions; only the deploy job receives Pages write and OIDC permissions. No API keys or stored repository secrets are used; no schedule is configured.
- **Evidence:** local `npm.cmd test` (6 passed), `npm.cmd run lint`, and a build with `PAGES_BASE_PATH=/ai-travel-planner-gfg/` succeeded; generated asset URLs include the repository path. Previous hosted CI runs: [46244619282](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg/actions/runs/46244619282) and [46244769890](https://github.com/SunkaraboinaPraveenKumar/ai-travel-planner-gfg/actions/runs/46244769890), both successful. Pages activation is still pending.

## Evidence integrity notes

- Default provider fixtures are synthetic; tests do not call external APIs.
- No API-backed value is marked verified. A `verified` state exists in the type contract for a future source-backed response, but the demo does not use it.
- Model/reasoning visibility is recorded in [`models-and-effort.md`](models-and-effort.md); unknown means the UI did not expose the value.

## Publication record

- Source was pushed to the user-provided public GitHub target. The `main` branch contains the Understand, implementation, and documentation commits.
- No credentials or real travel records were committed. `.env`, `node_modules`, and `dist` are ignored.
- A live deployment remains pending the Pages source setting and successful deploy run.
