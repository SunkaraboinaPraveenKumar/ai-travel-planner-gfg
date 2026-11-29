# Wayfinder: Understand

## Problem

Travel planning is fragmented and easy to get wrong: travelers must turn dates, a budget, group needs, and interests into a feasible sequence of activities. A polished list can still be unusable if it packs in too many stops, assumes implausible transfers, or hides uncertainty and cost.

## Users and outcome

The primary user is an individual or group organizer planning a leisure trip. They need to provide an origin, destination, dates or duration, party size, budget and currency, interests, and special requirements; receive a practical editable day-by-day draft; understand its feasibility and estimated category costs; and save and revisit it.

## Assumptions to validate

- The first release is a responsive web app and local demo, not a booking service.
- A deterministic synthetic demo can prove the planning, editing, saving, and sanity-check experience without API keys or network calls.
- Place and AI integrations are optional adapters. Without a source response, details must be labeled estimated or unavailable, never verified.
- Users can edit one day or section and regenerate only that part while retaining the rest.
- Local persistence is appropriate for a single-user demo; it is not an account or cloud-sync system.
- Budget is a planning estimate. Currency and party-size assumptions must be visible.

## Risks

- False precision in travel time, prices, hours, ratings, or availability can make a plan unsafe or misleading.
- Overpacked days and impractical transfers can undermine trust even when the suggestions are appealing.
- Budget estimates can be mistaken for quotes unless assumptions and provenance are clear.
- Special requirements may contain sensitive personal details; the demo should avoid transmitting or logging them.
- Regeneration must not silently erase user edits outside the selected day or section.
- Provider outages, absent credentials, and malformed responses must leave the deterministic demo usable.

## Acceptance criteria

1. A guided form or conversation collects origin, destination, dates/duration, party size, budget, interests, and special requirements.
2. A usable deterministic demo generates an editable itinerary with day-level regeneration and optional hotel suggestions.
3. A sanity check flags configurable overpacked days and unrealistic travel gaps, with an understandable reason.
4. Category budget estimates are visible; exceeding the stated budget produces a warning. Every factual field is marked verified, estimated, or unavailable and carries source/provenance where applicable.
5. Regenerating one day/section leaves all other days and edits intact. Trips can be saved and revisited.
6. Provider interfaces isolate external AI and place search; demo/test providers use synthetic fixtures and tests make no real API calls.
7. Secrets stay server-side; `.env.example` contains placeholders only; repository contains no user records or credentials.
8. A clean independent Git repository has meaningful commits, setup/run/test documentation, `AGENTS.md`, evidence artifacts, and a runnable release path.

## One-month plan (four weekly milestones)

### Week 1 — Understand and plan

- Record the problem, user, assumptions, risks, acceptance criteria, and delivery plan (this file).
- Inspect only this new folder and the installed toolchain; select a small TypeScript stack and document its tradeoffs.
- Define data contracts, uncertainty/provenance rules, sanity-check heuristics, and the demo flow before coding.
- **Exit evidence:** architecture/plan notes and a clean initial repository.

### Week 2 — Build the usable demo

- Implement the responsive trip intake and deterministic itinerary generation from synthetic fixtures.
- Add itinerary editing, scoped day regeneration, local save/revisit, and optional hotel suggestions.
- Add explicit provenance labels, category estimates, budget warning, and transparent feasibility checks.
- **Exit evidence:** working local demo and a focused feature commit.

### Week 3 — Test and review

- Add unit tests for synthetic provider output, sanity rules, budget math, provenance, persistence, and scoped regeneration.
- Review accessibility, responsive behavior, data handling, failure states, and secret boundaries; fix findings.
- **Exit evidence:** passing offline tests, review notes, and resolved findings.

### Week 4 — Document and ship preparation

- Complete `AGENTS.md`, setup instructions, lifecycle evidence, model/effort record, and submission checklist.
- Verify a clean install/build/run path and capture screenshots/release notes.
- Prepare a concrete public repository and runnable release candidate for review.
- **Exit evidence:** reproducible local release candidate and checklist. Public publishing/deployment happens only after the user approves the presented repository/release state.

## Current status

Understand is documented. The workspace appeared empty on initial inspection. Toolchain checks and stack selection are pending; no implementation, external lookup, test, or release has yet been performed.
