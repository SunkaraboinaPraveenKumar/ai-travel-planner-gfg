# Wayfinder Requirements

## Provenance and status

This document formalizes the original Wayfinder request. Its source is the user's original product brief and [`UNDERSTAND.md`](UNDERSTAND.md), which was written before implementation began. The original brief and Understand artifact guided the build. This requirements file is a later traceability artifact; it does not claim to have existed before the code.

Status below means whether the current project satisfies the requirement, not when a particular file was written.

## Problem and users

Travelers need to turn a destination, dates, group needs, budget, and interests into a practical itinerary. A useful plan should help with pacing and cost while making uncertainty visible. The primary user is a traveler or group organizer planning a leisure trip.

## Functional requirements

| ID | Requirement | Acceptance check | Current status |
| --- | --- | --- | --- |
| R1 | Collect origin, destination, start date or flexible dates, duration, traveler count, budget, interests, and special requirements. | The trip form contains all fields and accepts flexible dates. | Met |
| R2 | Generate an editable, day-by-day itinerary and optional stay suggestions. | A deterministic plan renders days, stops, editable stop notes, and a stay card. | Met for demo; stay is a synthetic area suggestion, not a property search |
| R3 | Let the traveler regenerate one day without replacing the rest of the itinerary. | Regeneration replaces only the selected day; unit test confirms sibling days retain identity. | Met |
| R4 | Detect overpacked days and potentially unrealistic transfer gaps. | More than three stops or more than two areas produces a warning; route cautions ask the user to verify with a live map. | Met as a heuristic; no route engine is connected |
| R5 | Estimate costs by category and warn when the estimate exceeds the budget. | Category totals, budget comparison, and over-budget warning are displayed. | Met for synthetic estimates |
| R6 | Mark factual suggestions with source confidence; do not invent precise live facts. | Synthetic facts are labeled estimated; unconnected travel times, hours, and ratings are labeled unavailable. | Met for the demo |
| R7 | Save and revisit trips. | Save and restore a trip using this browser's local storage. | Met; storage is local to the browser |
| R8 | Keep the demo usable without API keys; isolate AI and place search behind providers. | Default behavior uses synthetic providers; tests make no network requests. | Met |

## Quality and safety requirements

- Do not copy code, assets, data, configuration, credentials, Git history, or dependencies from the separate existing project.
- Do not commit secrets, tokens, or real traveler records. `.env.example` contains placeholders only.
- Do not put external provider credentials in browser code. A real provider requires a server-side adapter.
- Keep source and confidence attached to data. Only mark information verified when an actual source returned it.
- Avoid precise travel times, live prices, ratings, and opening hours unless a connected source supplies them.
- Use synthetic fixtures for tests; tests must not call real services.
- Keep the app responsive and operable with keyboard controls. Browser/viewport and keyboard review is still pending.

## Scope limits and known gaps

- The current product is a browser-only demo. It has no user accounts, cloud sync, booking, live AI, map, or place search.
- The demo collects interests and special requirements, but its deterministic fixture does not personalize the itinerary from those fields.
- The demo UI currently displays USD; the request model carries a currency field, but currency selection is not exposed.
- The local production build passes. A served-page smoke check and screenshots have not been completed in this sandbox.

# Wayfinder Requirements

## India-focused planning update

- Offer curated deterministic itinerary templates for Indian destinations, using India-relevant defaults and INR.
- Include prominent sample journeys for Jaipur, Agra, Varanasi, and Mumbai with destination photography and visible attribution.
- Show a Google Maps search link for each named stop; present it as a search handoff, not verified directions or travel-time data.
- Show all saved trips in a scrollable list, including each trip destination image, and retain local save/revisit behavior.
- Keep synthetic cost estimates explicitly estimated and leave live prices, hours, ratings, and route times unavailable.
- Keep generic fallback for unsupported destinations and preserve scoped day regeneration.

## India breadth update

- Extend the curated demo beyond four cities to include major metro cities, significant religious destinations, historic built heritage, beaches, waterfalls, and mountain/nature regions.
- Let travelers browse and start from categorized sample destinations rather than typing every location from scratch.
- Each destination guide must have a matching image with author/license attribution and named, city-contextual stops; unsupported locations continue to use the generic template.
- Keep faith sites described respectfully, with no inferred ritual/access details, and clearly treat all plans as suggestions requiring local/current checks.
- Cover Delhi, Mumbai, Chennai, Hyderabad, Bengaluru, Kolkata, Ahmedabad, and Pune as metro hubs; include major temple and religious-site suggestions such as Kapaleeshwarar, Dagdusheth Ganpati, Pataleshwar, Dakshineswar Kali, and Tirumala Venkateswara, alongside architecture/heritage, beach, waterfall, and mountain/nature sample categories with filters to browse them.
- Match city names and aliases as complete tokens to avoid false matches such as Agra inside Niagara.

## Acceptance

- Default demo opens on an Indian itinerary with India-specific place names and INR budget.
- Choosing one of the India sample destinations creates its curated synthetic plan.
- Photos include descriptive alt text and source/author/license attribution links.
- Each itinerary stop links to a URL-encoded Google Maps search for the stop and destination.
- More than four locally saved trips can be browsed and restored; no fake trips are seeded as user-saved.
- Synthetic tests cover each destination mapping, map URL encoding, estimate provenance, and saved trip list behavior where unit-testable.
