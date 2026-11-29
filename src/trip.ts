export type Confidence = 'verified' | 'estimated' | 'unavailable'

export interface SourcedValue<T> {
  value: T
  confidence: Confidence
  source: string
}

export interface TripRequest {
  origin: string
  destination: string
  startDate: string
  duration: number
  travelers: number
  budget: number
  currency: string
  interests: string[]
  requirements: string
}

export interface Stop {
  id: string
  name: string
  area: string
  kind: string
  note: string
  cost: SourcedValue<number>
}

export interface TripDay {
  id: string
  title: string
  date: string
  stops: Stop[]
  transferNote: SourcedValue<string>
  userEdited?: boolean
}

export interface CostLine {
  category: string
  amount: number
  confidence: Confidence
  source: string
}

export interface Trip {
  id: string
  request: TripRequest
  days: TripDay[]
  hotel: { name: string; area: string; nightly: SourcedValue<number> }
  costs: CostLine[]
  createdAt: string
}

export interface AIPlannerProvider {
  createTrip(request: TripRequest): Trip
  regenerateDay(request: TripRequest, day: TripDay, dayIndex: number): TripDay
}

export interface PlaceSearchProvider {
  suggestPlaces(destination: string, interests: string[]): Stop[]
}

const makeStop = (id: string, name: string, area: string, kind: string, note: string, cost: number): Stop => ({
  id, name, area, kind, note,
  cost: { value: cost, confidence: 'estimated', source: 'Wayfinder demo estimate' },
})

const demoDays = [
  {
    title: 'Settle into the city',
    transfer: 'Keep the first day gentle; airport transfer is not included in this demo.',
    stops: [
      makeStop('alfama', 'Alfama lanes', 'Alfama', 'Neighborhood walk', 'Follow the tiled lanes uphill and pause at the small miradouros.', 0),
      makeStop('castle', 'Castelo de São Jorge', 'Alfama', 'History', 'Allow room for the ramparts and views. Entry is an estimate; check the venue before you go.', 16),
      makeStop('dinner', 'Dinner near the river', 'Baixa', 'Food', 'Choose a spot when you arrive; this is a flexible meal window, not a named reservation.', 28),
    ],
  },
  {
    title: 'Riverside & design',
    transfer: 'Belém is outside the central cluster. Group its waterfront stops together and verify your route on the day.',
    stops: [
      makeStop('jeronimos', 'Mosteiro dos Jerónimos', 'Belém', 'Architecture', 'A major landmark with time to explore the exterior and cloister.', 18),
      makeStop('river', 'Belém waterfront', 'Belém', 'Open air', 'Unhurried river views and a break between visits.', 0),
      makeStop('maaat', 'MAAT riverside', 'Belém', 'Art & design', 'Modern architecture and exhibitions; access details can change.', 15),
    ],
  },
  {
    title: 'A slower local day',
    transfer: 'Keep today within one neighborhood so there is room for a spontaneous stop.',
    stops: [
      makeStop('market', 'Time Out Market', 'Cais do Sodré', 'Food', 'A flexible lunch hall; meal cost depends on what you choose.', 24),
      makeStop('chiado', 'Chiado bookshops & cafés', 'Chiado', 'Neighborhood walk', 'Browse at your own pace and take a café break.', 12),
    ],
  },
  {
    title: 'Views before farewell',
    transfer: 'A lighter final day leaves a buffer for packing and your onward journey.',
    stops: [
      makeStop('park', 'Eduardo VII viewpoint', 'Marquês de Pombal', 'Open air', 'A relaxed walk with a broad city view.', 0),
      makeStop('lunch', 'A farewell lunch', 'Avenida', 'Food', 'Pick a nearby place based on the day’s opening and availability.', 22),
    ],
  },
]

const genericDays = [
  {
    title: 'Arrive & find your bearings',
    transfer: 'Keep the first day close to your accommodation. This demo has no live maps or airport transfer information.',
    stops: [
      makeStop('orientation', 'City-center orientation walk', 'Central area', 'Neighborhood walk', 'A gentle first loop. Pick a nearby route after checking your location.', 0),
      makeStop('local-cafe', 'A café break', 'Central area', 'Food', 'Choose a place that fits your preferences when you arrive.', 12),
    ],
  },
  {
    title: 'Explore one area at a time',
    transfer: 'No map routing is connected. Keep stops in one district and check a live route before you go.',
    stops: [
      makeStop('local-museum', 'A local museum or gallery', 'Central area', 'Culture', 'Pick a venue that matches your interests; confirm current access details directly.', 16),
      makeStop('local-park', 'A nearby garden or park', 'Central area', 'Open air', 'A flexible pause between indoor visits.', 0),
    ],
  },
  {
    title: 'Make room for a favorite',
    transfer: 'Keep today flexible. Verify directions and opening information with the venue or a live map.',
    stops: [
      makeStop('local-market', 'A market or food hall', 'Central area', 'Food', 'Browse and choose what appeals on the day; meal cost depends on your choices.', 22),
      makeStop('local-favorite', 'A place from your shortlist', 'Central area', 'Your pick', 'Swap in a specific place once you have checked its location and details.', 0),
    ],
  },
  {
    title: 'A slower final day',
    transfer: 'A lighter final day leaves a buffer for packing and your onward journey.',
    stops: [
      makeStop('local-view', 'A nearby viewpoint or public square', 'Central area', 'Open air', 'Choose an easy stop close to where you are staying.', 0),
      makeStop('farewell-meal', 'A farewell meal', 'Central area', 'Food', 'Pick a nearby place based on the day’s opening and availability.', 22),
    ],
  },
]

const templatesFor = (destination: string) => destination.toLowerCase().includes('lisbon') ? demoDays : genericDays

export const mockPlannerProvider: AIPlannerProvider = {
  createTrip(request) {
    const duration = Math.max(1, Math.min(7, request.duration || 4))
    const templates = templatesFor(request.destination)
    const days = Array.from({ length: duration }, (_, index) => {
      const template = templates[index % templates.length]
      const date = request.startDate
        ? new Date(new Date(`${request.startDate}T12:00:00`).getTime() + index * 86400000).toISOString().slice(0, 10)
        : ''
      return {
        id: `day-${index + 1}`,
        title: template.title,
        date,
        stops: template.stops.map((stop) => ({ ...stop, id: `${stop.id}-${index + 1}` })),
        transferNote: { value: template.transfer, confidence: 'estimated' as const, source: 'Wayfinder demo heuristic' },
      }
    })
    return {
      id: crypto.randomUUID(), request: { ...request }, days,
      hotel: {
        name: `Stay suggestion · central ${request.destination.split(',')[0] || 'destination'}`, area: `Central ${request.destination.split(',')[0] || 'area'}`,
        nightly: { value: 145, confidence: 'estimated', source: 'Synthetic demo estimate; no property queried' },
      },
      costs: [
        { category: 'Stay', amount: 145 * Math.max(0, duration - 1), confidence: 'estimated', source: 'Demo nightly estimate × trip nights' },
        { category: 'Food', amount: days.flatMap((day) => day.stops).filter((stop) => stop.kind === 'Food').reduce((sum, stop) => sum + stop.cost.value, 0) * request.travelers, confidence: 'estimated', source: 'Synthetic meal estimates × travelers' },
        { category: 'Activities', amount: days.flatMap((day) => day.stops).filter((stop) => stop.kind !== 'Food').reduce((sum, stop) => sum + stop.cost.value, 0) * request.travelers, confidence: 'estimated', source: 'Synthetic stop estimates × travelers' },
        { category: 'Local transport', amount: 12 * request.travelers * duration, confidence: 'estimated', source: 'Synthetic allowance per traveler/day' },
      ],
      createdAt: new Date().toISOString(),
    }
  },
  regenerateDay(_request, day, dayIndex) {
    const templates = templatesFor(_request.destination)
    const template = templates[(dayIndex + 1) % templates.length]
    return {
      ...day,
      title: template.title,
      stops: template.stops.map((stop) => ({ ...stop, id: `${stop.id}-${day.id}-${Date.now()}` })),
      transferNote: { value: template.transfer, confidence: 'estimated', source: 'Wayfinder demo heuristic' },
      userEdited: false,
    }
  },
}

// Synthetic suggestions deliberately carry estimated provenance. A future place
// adapter must preserve the source and confidence returned by its real source.
export const mockPlaceSearchProvider: PlaceSearchProvider = {
  suggestPlaces(_destination, _interests) {
    return templatesFor(_destination)[0].stops.map((stop) => ({ ...stop }))
  },
}

export const sanityCheck = (trip: Trip) => {
  const checks = trip.days.flatMap((day) => {
    const issues: { dayId: string; level: 'watch' | 'note'; message: string }[] = []
    if (day.stops.length > 3) issues.push({ dayId: day.id, level: 'watch', message: `${day.stops.length} planned stops may leave too little breathing room.` })
    const areas = new Set(day.stops.map((stop) => stop.area))
    if (areas.size > 2) issues.push({ dayId: day.id, level: 'watch', message: 'Stops span several areas. Check the route and transfer time before committing.' })
    if (day.stops.length > 0 && day.stops.length <= 3) issues.push({ dayId: day.id, level: 'note', message: 'Pacing looks manageable from stop count; confirm travel gaps with a live map.' })
    return issues
  })
  const total = trip.costs.reduce((sum, line) => sum + line.amount, 0)
  const overBudget = total > trip.request.budget
  return { checks, total, overBudget }
}

export const replaceTripDay = (trip: Trip, dayIndex: number, replacement: TripDay): Trip => ({
  ...trip,
  days: trip.days.map((day, index) => index === dayIndex ? replacement : day),
})

export const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(amount)

export const STORAGE_KEY = 'wayfinder.saved-trips.v1'

