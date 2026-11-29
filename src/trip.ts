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

export interface DestinationGuide {
  city: string
  state: string
  image: string
  imageAlt: string
  imageSource: string
  imageCredit: string
  imageLicense: string
  days: typeof genericDays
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
  cost: cost > 0
    ? { value: cost, confidence: 'estimated', source: 'Wayfinder demo estimate' }
    : { value: 0, confidence: 'unavailable', source: 'No venue price source connected' },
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

const jaipurDays = [
  { title: 'Pink City first look', transfer: 'Keep this first loop around the old city; verify current traffic and access on the day.', stops: [
    makeStop('hawa-mahal', 'Hawa Mahal', 'Badi Chaupar, Pink City', 'Architecture', 'Admire the landmark facade and browse the surrounding old-city streets. Entry and access details are not live-checked.', 0),
    makeStop('city-palace', 'City Palace', 'Pink City', 'History', 'Explore the palace complex at a comfortable pace; confirm current visitor arrangements directly.', 0),
    makeStop('johari-bazaar', 'Johari Bazaar', 'Pink City', 'Market & food', 'Leave time to browse local shops and choose a meal that suits your group.', 0),
  ] },
  { title: 'Fort views & a slower afternoon', transfer: 'Amber Fort is outside the old-city cluster. Check a live map before combining it with other distant stops.', stops: [
    makeStop('amber-fort', 'Amber Fort', 'Amer', 'Fort & history', 'Allow a generous visit window and check official visitor guidance before travel.', 0),
    makeStop('panna-meena', 'Panna Meena ka Kund', 'Amer', 'Architecture', 'A stepwell near Amer for a short architecture stop; check access and local guidance.', 0),
  ] },
  { title: 'Gardens & craft', transfer: 'Use a live map to choose a practical order based on where you are staying.', stops: [
    makeStop('hawa-mahal-return', 'Hawa Mahal area', 'Pink City', 'Neighborhood walk', 'Return for a flexible old-city walk, with breaks for chai and local crafts.', 0),
    makeStop('albert-hall', 'Albert Hall Museum', 'Ram Niwas Garden', 'Museum', 'A museum option for an indoor break; verify current hours and tickets with the venue.', 0),
  ] },
  { title: 'Flexible final morning', transfer: 'Leave a buffer for checkout and onward travel; no live route timing is available.', stops: [
    makeStop('central-park', 'Central Park', 'C-Scheme', 'Open air', 'Take an easy morning walk and keep the final stop close to your departure plan.', 0),
    makeStop('jaipur-food', 'Jaipur food stop', 'Choose near your route', 'Food', 'Try a local meal of your choice; food prices are not connected.', 0),
  ] },
]

const agraDays = [
  { title: 'Taj Mahal & old Agra', transfer: 'Plan monument visits around current entry guidance; travel times are not connected.', stops: [makeStop('taj-mahal', 'Taj Mahal', 'Tajganj', 'Monument', 'See the monument and gardens; verify entry rules and visitor information with the official source.', 0), makeStop('agra-fort', 'Agra Fort', 'Rakabganj', 'Fort & history', 'Explore the fort complex; confirm access details directly.', 0)] },
  { title: 'Craft & a flexible finish', transfer: 'Keep this day flexible for local traffic and onward connections.', stops: [makeStop('mehtab-bagh', 'Mehtab Bagh', 'Across the Yamuna', 'Garden & views', 'A garden viewpoint across the river; verify access before setting out.', 0), makeStop('agra-market', 'Agra craft and food stop', 'Central Agra', 'Food & crafts', 'Choose a locally convenient place; costs and opening details are unavailable.', 0)] },
]

const varanasiDays = [
  { title: 'Riverfront orientation', transfer: 'Ghats are best explored at a considerate pace; check local guidance and live routes.', stops: [makeStop('dashashwamedh', 'Dashashwamedh Ghat', 'Ganga riverfront', 'Riverfront', 'Walk the riverfront and observe respectfully; ceremony timings are not provided.', 0), makeStop('assighat', 'Assi Ghat', 'Assi', 'Riverfront', 'Explore this riverfront area and leave room for a break.', 0)] },
  { title: 'Old lanes & a slower day', transfer: 'The old-city lanes can be busy. Confirm accessibility and the route locally.', stops: [makeStop('old-city', 'Varanasi old-city lanes', 'Near the ghats', 'Neighborhood walk', 'Take a short, flexible walk through the lanes with a local orientation.', 0), makeStop('local-food', 'Local vegetarian food stop', 'Choose near your stay', 'Food', 'Pick a suitable meal locally; dietary details and prices are not verified.', 0)] },
]

const mumbaiDays = [
  { title: 'Colaba & the waterfront', transfer: 'Keep these South Mumbai stops together; use a live map for current traffic.', stops: [makeStop('gateway', 'Gateway of India', 'Colaba waterfront', 'Landmark', 'Visit the waterfront landmark and check current public access locally.', 0), makeStop('csmvs', 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 'Fort', 'Museum', 'Museum option; verify current visitor information with the venue.', 0), makeStop('colaba', 'Colaba Causeway', 'Colaba', 'Market & food', 'Browse at a relaxed pace and choose food that fits your preferences.', 0)] },
  { title: 'Marine Drive & city culture', transfer: 'Marine Drive and the Fort district are separate clusters; check travel conditions before combining.', stops: [makeStop('marine-drive', 'Marine Drive', 'Churchgate', 'Waterfront walk', 'Take a flexible waterfront walk; no live conditions are provided.', 0), makeStop('oval-maidan', 'Oval Maidan heritage walk', 'Fort', 'Architecture', 'A self-guided exterior walk; confirm access and local conditions.', 0)] },
]

const guides: DestinationGuide[] = [
  { city: 'Jaipur', state: 'Rajasthan', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg/960px-Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg', imageAlt: 'Hawa Mahal facade in Jaipur', imageSource: 'https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg', imageCredit: 'A.Savin, Wikipedia', imageLicense: 'Free Art License (FAL)', days: jaipurDays },
  { city: 'Agra', state: 'Uttar Pradesh', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Taj_Mahal%2C_Agra%2C_India_edit2.jpg/960px-Taj_Mahal%2C_Agra%2C_India_edit2.jpg', imageAlt: 'Taj Mahal and its garden in Agra', imageSource: 'https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg', imageCredit: 'Yann Forget; edited by King of Hearts, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: agraDays },
  { city: 'Varanasi', state: 'Uttar Pradesh', image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Munshi_Ghat_in_Varanasi.jpg', imageAlt: 'Munshi Ghat on the Ganges in Varanasi', imageSource: 'https://commons.wikimedia.org/wiki/File:Munshi_Ghat_in_Varanasi.jpg', imageCredit: 'Patrick Barry, Wikimedia Commons', imageLicense: 'CC BY-SA 2.0', days: varanasiDays },
  { city: 'Mumbai', state: 'Maharashtra', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Mumbai_03-2016_31_Gateway_of_India.jpg/960px-Mumbai_03-2016_31_Gateway_of_India.jpg', imageAlt: 'Gateway of India at the Mumbai waterfront', imageSource: 'https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_31_Gateway_of_India.jpg', imageCredit: 'A.Savin, Wikipedia', imageLicense: 'Free Art License (FAL)', days: mumbaiDays },
]

export const getDestinationGuide = (destination: string): DestinationGuide | undefined =>
  guides.find((guide) => destination.toLowerCase().includes(guide.city.toLowerCase()))

export const googleMapsSearchUrl = (place: string, destination: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${destination}`)}`

const templatesFor = (destination: string) => getDestinationGuide(destination)?.days ?? (destination.toLowerCase().includes('lisbon') ? demoDays : genericDays)

export const mockPlannerProvider: AIPlannerProvider = {
  createTrip(request) {
    const duration = Math.max(1, Math.min(7, request.duration || 4))
    const templates = templatesFor(request.destination)
    const indian = Boolean(getDestinationGuide(request.destination))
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
        nightly: { value: indian ? 2500 : 145, confidence: 'estimated', source: 'Synthetic demo estimate; no property queried' },
      },
      costs: [
        { category: 'Stay', amount: (indian ? 2500 : 145) * Math.max(0, duration - 1), confidence: 'estimated', source: 'Demo nightly estimate × trip nights' },
        { category: 'Food', amount: (days.flatMap((day) => day.stops).filter((stop) => stop.kind === 'Food').length || duration) * (indian ? 500 : 22) * request.travelers, confidence: 'estimated', source: 'Synthetic meal estimates × travelers' },
        { category: 'Activities', amount: days.flatMap((day) => day.stops).filter((stop) => stop.kind !== 'Food').reduce((sum, stop) => sum + stop.cost.value, 0) * request.travelers + (indian ? 800 * request.travelers * duration : 0), confidence: 'estimated', source: indian ? 'Synthetic per-person daily activity allowance; actual entry prices unavailable' : 'Synthetic stop estimates × travelers' },
        { category: 'Local transport', amount: (indian ? 600 : 12) * request.travelers * duration, confidence: 'estimated', source: 'Synthetic allowance per traveler/day' },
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
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(amount)

export const STORAGE_KEY = 'wayfinder.saved-trips.v1'

