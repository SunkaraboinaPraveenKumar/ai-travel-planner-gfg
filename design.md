# Wayfinder Design

## Design basis and chronology

The original product direction and acceptance intent came from the user brief and pre-build [`UNDERSTAND.md`](UNDERSTAND.md). The React/TypeScript/Vite choice was made before scaffolding; the detailed architecture was formalized in [`PLAN.md`](PLAN.md) during implementation. This design document consolidates the implemented architecture afterward; it is not presented as a file that preceded implementation.

## Product shape

Wayfinder is a responsive, browser-only trip-planning workspace. The main screen pairs a day-by-day itinerary with a budget snapshot, heuristic sanity checks, and an optional stay-area suggestion. A modal collects trip inputs. Users can edit stop notes, refresh one day, save a trip, and restore a saved trip in the same browser.

## Stack and modules

- **React + TypeScript + Vite:** UI, typed domain model, and local development/build.
- **`src/App.tsx`:** trip form, itinerary display/editing, regeneration, local save/revisit, and budget/check presentation.
- **`src/trip.ts`:** request/trip/provenance types, `AIPlannerProvider` and `PlaceSearchProvider`, deterministic demo providers, sanity checks, budget totals, and `replaceTripDay`.
- **`src/trip.test.ts`:** offline unit tests using synthetic inputs.
- **`src/App.css` and `src/index.css`:** responsive presentation and shared styles.
- **`.github/workflows/ci.yml`:** read-only GitHub Actions workflow for install, tests, build, and lint. It does not deploy.
- **`.agents/skills/wayfinder-trip-planner/SKILL.md`:** project-specific rules for future trip-planning changes.

## Data flow

1. The form collects a `TripRequest`.
2. The deterministic `mockPlannerProvider` creates a `Trip` from synthetic destination templates. Lisbon has a small named fixture; other destinations receive generic suggestions to avoid implying false local knowledge.
3. Each suggestion/cost carries a confidence label and source description. Demo values are estimates. Live travel times, venue hours, and ratings are unavailable.
4. `sanityCheck` evaluates stop count, neighborhood/area spread, and total estimated category cost against the entered budget. It does not calculate routes or predict travel time.
5. `replaceTripDay` immutably swaps the chosen day while preserving all other day objects.
6. The user explicitly saves to browser local storage; trips are not sent to a service.

## Privacy and integration boundaries

- The default app and tests are offline and deterministic.
- Do not call a provider from tests or expose service credentials in the client.
- A future live AI or place-search service must be added behind the provider interfaces with credentials and requests handled server-side.
- Never relabel synthetic or inferred values as verified.
- No accounts, analytics, booking flow, recurring job, or deployment pipeline are part of this design.

## Deliberate constraints and follow-up gaps

- Interests and special requirements are collected, but current fixtures do not tailor suggestions from them.
- The current interface uses USD rather than offering a currency picker.
- The hotel panel suggests a central area using synthetic values; it does not identify a queried property.
- Browser rendering, mobile screenshots, and keyboard accessibility have not yet been reviewed manually.
- Production build is successful, but the preview server was not reachable from a follow-up HTTP check in this sandbox.

