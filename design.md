# Wayfinder Design

## India destination experience

Add destination metadata and deterministic city templates inside `src/trip.ts` without adding dependencies or external runtime calls. Each curated city entry owns a photo URL, photo source/attribution/license link, alt text, and synthetic day templates. Unsupported destinations continue through the generic template.

The UI uses metadata for featured sample-trip cards, saved-trip thumbnails, and itinerary visuals. Stop links use Google Maps public search URLs with an encoded place and city; this does not calculate routes. Keep curated costs and transfer notes marked estimated. Saved trips remain traveler-created browser-local data; never seed examples into the saved list.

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
- **`vite.config.ts`:** accepts `PAGES_BASE_PATH` for the GitHub Pages build; defaults to `/` locally.
- **`.github/workflows/ci.yml`:** read-only GitHub Actions workflow for install, tests, build, and lint on pushes and pull requests.
- **`.github/workflows/deploy-pages.yml`:** separate GitHub Pages build/deploy workflow for pushes to `main` and manual dispatch. It checks tests and lint before publishing `dist`.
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
- No accounts, analytics, or booking flow are part of this design. GitHub Pages is the static deployment target; repository Settings must enable GitHub Actions as the Pages source before the first deployment. There are no scheduled workflows.

## Deliberate constraints and follow-up gaps

- Interests and special requirements are collected, but current fixtures do not tailor suggestions from them.
- The current interface uses USD rather than offering a currency picker.
- The hotel panel suggests a central area using synthetic values; it does not identify a queried property.
- Browser rendering, mobile screenshots, and keyboard accessibility have not yet been reviewed manually.
- Production build is successful, but the preview server was not reachable from a follow-up HTTP check in this sandbox.

# India destination experience

Add destination metadata and deterministic city templates inside `src/trip.ts` without adding dependencies or external runtime calls. Each curated city entry owns a photo URL, photo source/attribution/license link, alt text, and synthetic day templates. Unsupported destinations continue through the generic template.

The UI uses the metadata for featured sample-trip cards, saved-trip thumbnails, and itinerary visuals. Stop links are generated with Google Maps' public search URL format and URL-encoded place plus city. This does not calculate routes. Keep all curated cost values and transfer notes marked estimated. Saved trips remain traveler-created browser-local data; never seed examples into the saved list.

## India breadth and categories

Keep the curated destination registry data-driven. Group entries into metro cities, sacred journeys, heritage, coast, waterfalls, and mountains/nature; a destination may carry multiple categories. The same registry drives browse filters, sample selection, itinerary templates, and saved-trip thumbnails, so no city gets a mismatched image. Match destinations carefully to avoid substring collisions. Templates remain synthetic; do not turn hand-curated suggestions into verified venue facts.
