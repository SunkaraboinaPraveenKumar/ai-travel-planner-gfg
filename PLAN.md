# Wayfinder implementation plan

## Stack decision

React + TypeScript + Vite is a lightweight fit for an interactive, editable single-page demo. React supports reusable form, itinerary, and budget UI; TypeScript makes trip/provider/provenance shapes explicit; Vite provides the official React TypeScript starter and a fast local workflow. The installed runtime is Node v24.13.0 and npm v11.9.0. Vite's official guide requires Node 20.19+ or 22.12+.

Dependencies added: React/React DOM, TypeScript, Vite, React plugin and type packages from the official starter; Vitest as a focused TypeScript-capable runner for the explicitly required offline tests. No UI or icon library was added; CSS and small text glyphs cover the current interface.

## Architecture

- Browser-only app with localStorage persistence. There is no account system, backend, or external request in this release.
- `AIPlannerProvider` and `PlaceSearchProvider` are separate small interfaces. Their current demo implementation is deterministic and synthetic.
- Trip facts use `SourcedValue<T>` with confidence and a source description. The current sample and estimates are labeled estimated; verified information is not asserted.
- `sanityCheck` flags days with more than three stops, multiple area clusters, and category estimates above the user budget. It uses stop count and area labels as a heuristic, not calculated map time.
- `replaceTripDay` performs immutable, selected-day replacement to retain every other day.
- Demo currency is USD; the data contract includes currency to support future selection. A budget warning is advisory, not a quote.

## Build sequence

1. Plan and data contract (complete): `UNDERSTAND.md`, this file.
2. Implement the synthetic, editable demo (complete): intake, itinerary, estimate provenance, pacing/budget cards, local save/revisit.
3. Test and review: offline unit tests, TypeScript production build, and lint pass. Browser/viewport and keyboard review remains pending because the dev server did not stay available.
4. Document and prepare release: `AGENTS.md`, README, lifecycle evidence, setup and checklist complete.
5. Production build succeeds and the source is published to the user-provided GitHub target. The local setup path is documented; served-page validation and live deployment remain open. No deployment was performed.
