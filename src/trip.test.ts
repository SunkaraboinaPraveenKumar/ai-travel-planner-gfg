import { describe, expect, it } from 'vitest'
import { getDestinationGuide, googleMapsSearchUrl, listDestinationGuides, mockPlaceSearchProvider, mockPlannerProvider, replaceTripDay, sanityCheck, type TripRequest } from './trip'

const request: TripRequest = {
  origin: 'Sample origin', destination: 'Sample destination', startDate: '2027-04-10', duration: 4,
  travelers: 2, budget: 2500, currency: 'USD', interests: ['Food'], requirements: '',
}

describe('synthetic planning providers', () => {
  it('creates requested day count with explicitly estimated synthetic values', () => {
    const trip = mockPlannerProvider.createTrip(request)
    expect(trip.days).toHaveLength(4)
    expect(trip.days[0].stops[0].cost.confidence).toBe('unavailable')
    expect(trip.hotel.nightly.confidence).toBe('estimated')
    expect(trip.costs.every((line) => line.confidence === 'estimated')).toBe(true)
  })

  it('avoids presenting Lisbon-specific places for a different destination', () => {
    const trip = mockPlannerProvider.createTrip({ ...request, destination: 'Kyoto, Japan' })
    expect(trip.days.flatMap((day) => day.stops).some((stop) => stop.name.includes('Lisbon') || stop.area === 'Belém')).toBe(false)
    expect(trip.hotel.name).toContain('Kyoto')
  })

  it('offers synthetic place suggestions through the separate place-search interface', () => {
    const places = mockPlaceSearchProvider.suggestPlaces('Sample destination', ['Food'])
    expect(places.length).toBeGreaterThan(0)
    expect(places.every((place) => place.cost.confidence === 'estimated' || place.cost.confidence === 'unavailable')).toBe(true)
    expect(mockPlaceSearchProvider.suggestPlaces('Kyoto, Japan', []).some((place) => place.area === 'Belém')).toBe(false)
  })

  it('creates destination-specific Indian plans with attributed cover metadata', () => {
    for (const city of ['Jaipur', 'Agra', 'Varanasi', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Goa', 'Amritsar', 'Shillong', 'Dharamshala', 'Bengaluru', 'Kolkata', 'Ahmedabad', 'Pune', 'Tirupati']) {
      const guide = getDestinationGuide(city)
      expect(guide?.imageSource).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(guide?.imageAlt).toBeTruthy()
      expect(guide?.imageCredit).toBeTruthy()
      expect(guide?.imageLicense).toBeTruthy()
      const indiaTrip = mockPlannerProvider.createTrip({ ...request, destination: `${city}, India`, currency: 'INR' })
      expect(indiaTrip.days[0].stops[0].name).not.toContain('Lisbon')
      expect(indiaTrip.hotel.nightly.value).toBe(2500)
      expect(indiaTrip.days.flatMap((day) => day.stops).every((stop) => stop.cost.confidence === 'unavailable' || stop.cost.confidence === 'estimated')).toBe(true)
    }
  })

  it('covers metro, sacred, heritage, coast, waterfall, and mountain trip types', () => {
    const categories = new Set(listDestinationGuides().flatMap((guide) => guide.categories))
    expect(categories).toEqual(new Set(['Metro cities', 'Sacred journeys', 'Heritage & architecture', 'Beaches & coast', 'Waterfalls', 'Mountains & nature']))
    for (const metro of ['Delhi', 'Mumbai', 'Chennai', 'Hyderabad', 'Bengaluru', 'Kolkata', 'Ahmedabad', 'Pune']) expect(getDestinationGuide(metro)?.categories).toContain('Metro cities')
    expect(getDestinationGuide('Tirupati')?.days[0].stops[0].name).toContain('Sri Venkateswara')
    expect(getDestinationGuide('Bangalore, Karnataka')?.city).toBe('Bengaluru')
    expect(getDestinationGuide('Niagara Falls, Canada')).toBeUndefined()
    expect(getDestinationGuide('Sohra (Cherrapunji), Meghalaya')?.city).toBe('Shillong')
  })

  it('encodes stop and destination in a Google Maps search handoff', () => {
    const url = googleMapsSearchUrl('Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 'Mumbai, India')
    expect(url).toContain('google.com/maps/search/')
    expect(decodeURIComponent(url)).toContain('Mumbai, India')
    expect(decodeURIComponent(url)).toContain('Chhatrapati Shivaji Maharaj Vastu Sangrahalaya')
  })
})

describe('sanity checks and scoped regeneration', () => {
  it('flags more than three stops and trips spanning several areas', () => {
    const trip = mockPlannerProvider.createTrip(request)
    const day = trip.days[0]
    const fourStops = [
      ...day.stops,
      { ...day.stops[0], id: 'extra', area: 'Belém' },
      { ...day.stops[0], id: 'extra-2', area: 'Faraway' },
    ]
    const checked = sanityCheck({ ...trip, days: [{ ...day, stops: fourStops }, ...trip.days.slice(1)] })
    expect(checked.checks.some((item) => item.message.includes('4 planned stops'))).toBe(true)
    expect(checked.checks.some((item) => item.message.includes('several areas'))).toBe(true)
  })

  it('warns when estimated category costs exceed the stated budget', () => {
    const trip = mockPlannerProvider.createTrip({ ...request, budget: 1 })
    expect(sanityCheck(trip).overBudget).toBe(true)
  })

  it('replaces only the selected day and preserves the rest', () => {
    const trip = mockPlannerProvider.createTrip(request)
    const refreshed = mockPlannerProvider.regenerateDay(request, trip.days[1], 1)
    const next = replaceTripDay(trip, 1, refreshed)
    expect(next.days[0]).toBe(trip.days[0])
    expect(next.days[2]).toBe(trip.days[2])
    expect(next.days[1]).toBe(refreshed)
  })
})
