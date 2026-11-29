---
name: wayfinder-trip-planner
description: Implement and review trip-planning features in the Wayfinder repository, especially provider boundaries, itinerary checks, budget estimates, provenance, and scoped regeneration.
---

# Wayfinder trip-planning work

Use this skill only for changes to the Wayfinder project. Read the repository's `AGENTS.md` and the relevant source and tests before editing.

## Project invariants

- Keep the default app and all tests deterministic and offline. Do not add real network calls to demo providers or tests.
- Preserve the `AIPlannerProvider` and `PlaceSearchProvider` boundaries. A real external integration needs a server-side adapter so credentials never reach browser code.
- Keep source and confidence with factual suggestions. Mark data `verified` only when the source actually returned it, use `estimated` for synthetic planning assumptions, and use `unavailable` when a requested fact is absent.
- Never fabricate precise prices, ratings, opening hours, or travel times. The current stop-count and area checks are heuristics; describe them as such.
- Keep destination suggestions appropriate to the requested destination. Lisbon fixtures must not appear for another destination; generic synthetic suggestions are the fallback.
- Regenerating a day must preserve all other days and keep the change immutable through `replaceTripDay`. Add a regression test when changing this behavior.
- Budget totals are estimates for the entered group and should stay consistent with the displayed categories and per-traveler stop assumptions.
- Do not put real travel records, secrets, or personal details in source, test fixtures, logs, or documentation.

## Validation

After code changes, run `npm test`, `npm run build`, and `npm run lint`. Tests must continue to use only synthetic fixtures. Follow `AGENTS.md` for setup, privacy, and publication boundaries.
