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
- Curated synthetic city templates include Delhi, Mumbai, Chennai, Hyderabad, Bengaluru/Bangalore, Kolkata, Jaipur, Agra, Varanasi, Goa, Amritsar, Shillong/Sohra/Cherrapunji, and Dharamshala. Use token/alias matching to prevent substring collisions and preserve matching destination context.
- Keep category tags aligned with the browse filters: metro cities, sacred journeys, heritage/architecture, beaches/coast, waterfalls, and mountains/nature.
- Destination photography is externally hosted on Wikimedia Commons. Preserve the author, file-page link, and exact license shown on that source page. Maps links are search handoffs, never calculated routing.
- Update `evidence/india-sources.md` when changing destination images or adding another curated destination; keep credits visible in the app.
- Zero/unknown entry prices must use `unavailable` provenance and be labeled that way in the UI. Category-level INR allowances remain synthetic `estimated` assumptions.
- Regenerating a day must preserve all other days and keep the change immutable through `replaceTripDay`. Add a regression test when changing this behavior.
- Budget totals are estimates for the entered group and should stay consistent with the displayed categories and per-traveler stop assumptions.
- Do not put real travel records, secrets, or personal details in source, test fixtures, logs, or documentation.

## Validation

After code changes, run `npm test`, `npm run build`, and `npm run lint`. Tests must continue to use only synthetic fixtures. Follow `AGENTS.md` for setup, privacy, and publication boundaries.
