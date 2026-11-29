import { useEffect, useMemo, useState } from 'react'
import { formatMoney, getDestinationGuide, googleMapsSearchUrl, listDestinationGuides, mockPlannerProvider, replaceTripDay, sanityCheck, STORAGE_KEY, type DestinationCategory, type Trip, type TripRequest } from './trip'
import './App.css'

const initialRequest: TripRequest = {
  origin: 'Bengaluru, India', destination: 'Jaipur, Rajasthan', startDate: '2027-12-12', duration: 4,
  travelers: 2, budget: 50000, currency: 'INR', interests: ['Architecture', 'Food', 'History'], requirements: '',
}
const interestOptions = ['Architecture', 'Food', 'Nature', 'Museums', 'History', 'Slow travel']
const destinationCategories: (DestinationCategory | 'All')[] = ['All', 'Metro cities', 'Sacred journeys', 'Heritage & architecture', 'Beaches & coast', 'Waterfalls', 'Mountains & nature']

function readTrips(): Trip[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Trip[] } catch { return [] }
}

function App() {
  const [request, setRequest] = useState(initialRequest)
  const [savedTrips, setSavedTrips] = useState<Trip[]>(readTrips)
  const [trip, setTrip] = useState<Trip>(() => mockPlannerProvider.createTrip(initialRequest))
  const [activeDay, setActiveDay] = useState(0)
  const [editing, setEditing] = useState(false)
  const [toast, setToast] = useState('')
  const [showPlanner, setShowPlanner] = useState(false)
  const [destinationCategory, setDestinationCategory] = useState<DestinationCategory | 'All'>('All')
  const sanity = useMemo(() => sanityCheck(trip), [trip])
  const day = trip.days[activeDay] ?? trip.days[0]
  const destinationGuide = getDestinationGuide(trip.request.destination)
  const sampleGuides = listDestinationGuides().filter((guide) => destinationCategory === 'All' || guide.categories.includes(destinationCategory))

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTrips)) }, [savedTrips])

  const patchRequest = <K extends keyof TripRequest>(key: K, value: TripRequest[K]) => setRequest((current) => ({ ...current, [key]: value }))
  const createPlan = (event: React.FormEvent) => {
    event.preventDefault()
    const next = mockPlannerProvider.createTrip(request)
    setTrip(next); setActiveDay(0); setShowPlanner(false); setToast('A fresh demo plan is ready')
    window.setTimeout(() => setToast(''), 2600)
  }
  const saveTrip = () => {
    const saved = { ...trip, request: { ...request } }
    setSavedTrips((trips) => [saved, ...trips.filter((item) => item.id !== trip.id)])
    setToast('Trip saved on this device')
    window.setTimeout(() => setToast(''), 2600)
  }
  const restoreTrip = (item: Trip) => { setTrip(item); setRequest(item.request); setActiveDay(0); setShowPlanner(false) }
  const regenerate = () => {
    if (!day) return
    const updated = mockPlannerProvider.regenerateDay(request, day, activeDay)
    setTrip((current) => replaceTripDay(current, activeDay, updated))
    setToast('Only this day was refreshed')
    window.setTimeout(() => setToast(''), 2600)
  }
  const updateStop = (stopId: string, note: string) => setTrip((current) => ({
    ...current, days: current.days.map((item, index) => index !== activeDay ? item : {
      ...item, userEdited: true, stops: item.stops.map((stop) => stop.id === stopId ? { ...stop, note } : stop),
    }),
  }))
  const toggleInterest = (value: string) => patchRequest('interests', request.interests.includes(value) ? request.interests.filter((item) => item !== value) : [...request.interests, value])
  const pickSample = (city: string) => {
    const guide = getDestinationGuide(city)!
    const destination = guide.state.toLowerCase() === guide.city.toLowerCase() ? `${guide.city}, India` : `${guide.city}, ${guide.state}, India`
    const nextRequest = { ...initialRequest, destination, currency: 'INR', budget: 50000 }
    setRequest(nextRequest); setTrip(mockPlannerProvider.createTrip(nextRequest)); setActiveDay(0)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Wayfinder home"><span className="brand-mark">w</span><span>wayfinder<span className="brand-period">.</span></span></a>
        <button className="new-trip" onClick={() => setShowPlanner(true)}><span>＋</span> Plan a new trip</button>
        <div className="side-label">WORKSPACE</div>
        <button className="nav-item active"><span className="nav-icon">▦</span> My itinerary</button>
        <button className="nav-item" onClick={() => document.getElementById('saved-trips')?.scrollIntoView({ behavior: 'smooth' })}><span className="nav-icon">◷</span> Saved trips <span className="nav-count">{savedTrips.length}</span></button>
        <div className="side-label saved-heading" id="saved-trips">YOUR TRIPS</div>
        {savedTrips.length ? <div className="saved-list">{savedTrips.map((item) => { const guide = getDestinationGuide(item.request.destination); return <button className="saved-link" key={item.id} onClick={() => restoreTrip(item)}>{guide ? <img src={guide.image} alt="" /> : <span className="saved-dot" />}{item.request.destination}</button> })}</div> : <p className="empty-saved">Your saved trips will show up here.</p>}
        <div className="sidebar-bottom"><div className="offline-chip"><span /> Demo mode is on</div><p>Plans stay on this device.<br />No account needed.</p></div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar"><div className="breadcrumb">My trips <span>/</span> <strong>{trip.request.destination}</strong></div><div className="top-actions"><span className="demo-badge"><i /> Synthetic demo</span><button className="avatar" aria-label="Guest profile">G</button></div></header>
        <div className="content-wrap">
          <section className="trip-heading">
            <div className="india-explorer"><div className="india-explorer-title"><span className="section-kicker">EXPLORE INDIA</span><strong>Find your kind of trip</strong></div><div className="india-categories" role="group" aria-label="Filter Indian destinations">{destinationCategories.map((category) => <button key={category} aria-pressed={destinationCategory === category} className={destinationCategory === category ? 'selected' : ''} onClick={() => setDestinationCategory(category)}>{category}</button>)}</div><div className="india-samples">{sampleGuides.map((guide) => <button key={guide.city} onClick={() => pickSample(guide.city)}><img src={guide.image} alt={guide.imageAlt} /><span>{guide.city}<small>{guide.state}</small><small>{guide.categories.join(' / ')}</small></span></button>)}</div></div>
            <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT ADVENTURE</div>
            <div className="title-row"><div><h1>{trip.request.destination.split(',')[0]}</h1><p className="trip-subtitle">A synthetic starting point for your own plans.</p></div><div className="heading-actions"><button className="button secondary" onClick={() => setShowPlanner(true)}><span>✎</span> Edit trip details</button><button className="button primary" onClick={saveTrip}><span>♧</span> Save trip</button></div></div>
            <div className="trip-meta"><span><b>⌖</b> {trip.request.origin} <span className="arrow">→</span> {trip.request.destination}</span><span><b>▦</b> {trip.request.duration} days</span><span><b>♙</b> {trip.request.travelers} travelers</span><span><b>◷</b> {trip.request.startDate ? new Date(`${trip.request.startDate}T12:00:00`).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : 'Dates flexible'}</span></div>
            {destinationGuide && <figure className="destination-cover"><img src={destinationGuide.image} alt={destinationGuide.imageAlt} /><figcaption><a href={destinationGuide.imageSource} target="_blank" rel="noreferrer">{destinationGuide.imageCredit} · {destinationGuide.imageLicense}</a></figcaption></figure>}
          </section>

          <section className={`sanity-banner ${sanity.overBudget || sanity.checks.some((item) => item.level === 'watch') ? 'has-watch' : ''}`}>
            <div className="sanity-icon">{sanity.overBudget ? '!' : '✦'}</div><div className="sanity-copy"><div className="sanity-title">{sanity.overBudget ? 'A couple of things to look at' : 'Your plan passes the sanity check'} <span className="beta-tag">BETA</span></div><p>{sanity.overBudget ? `The current estimate is ${formatMoney(sanity.total, trip.request.currency)} — above your ${formatMoney(trip.request.budget, trip.request.currency)} budget.` : 'We’ve checked the pacing and budget assumptions. A few estimates still need your confirmation.'}</p></div><button className="text-button" onClick={() => document.getElementById('budget-card')?.scrollIntoView({ behavior: 'smooth' })}>Review plan <span>→</span></button>
          </section>

          <div className="dashboard-grid">
            <section className="itinerary-card card">
              <div className="section-head"><div><div className="section-kicker">THE PLAN</div><h2>Your itinerary</h2></div><button className="button small secondary" onClick={() => setEditing(!editing)}>{editing ? '✓ Done editing' : '✎ Edit plan'}</button></div>
              <div className="day-tabs" role="tablist" aria-label="Trip days">{trip.days.map((item, index) => <button role="tab" aria-selected={activeDay === index} className={`day-tab ${activeDay === index ? 'selected' : ''}`} key={item.id} onClick={() => setActiveDay(index)}><span>DAY {index + 1}</span><b>{item.date ? new Date(`${item.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }) : 'Flexible'}</b></button>)}</div>
              {day && <div className="day-content"><div className="day-title-row"><div><h3>{day.title}</h3><span className="day-date">{day.date ? new Date(`${day.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'Day plan · dates flexible'}</span></div><button className="regen-button" onClick={regenerate}><span>↻</span> Regenerate day</button></div>
                <div className="timeline">{day.stops.map((stop, index) => <article className="stop-row" key={stop.id}><div className="timeline-track"><span className={`stop-number ${index === 0 ? 'first' : ''}`}>{String(index + 1).padStart(2, '0')}</span>{index < day.stops.length - 1 && <span className="track-line" />}</div><div className="stop-card"><div className="stop-top"><div><span className="stop-kind">{stop.kind}</span><h4>{stop.name}</h4></div><span className="confidence estimated"><i /> Suggestion</span></div><div className="stop-area">⌖ &nbsp;{stop.area}<span className="area-sep">·</span>{stop.cost.confidence === "unavailable" ? <span className="unavailable-cost">Entry cost unavailable &middot;</span> : <span>{formatMoney(stop.cost.value, request.currency)} / traveler &middot;</span>}<a href={googleMapsSearchUrl(stop.name, trip.request.destination)} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div>{editing ? <textarea aria-label={`Edit ${stop.name} note`} value={stop.note} onChange={(event) => updateStop(stop.id, event.target.value)} /> : <p className="stop-note">{stop.note}</p>}</div></article>)}</div>
                <div className="transfer-note"><span className="transfer-icon">⇢</span><div><strong>Between stops</strong><p>{day.transferNote.value} <span className="confidence estimated"><i /> Estimate</span></p></div></div>
                <div className="day-footer"><span>{day.stops.length} suggested stops <span>·</span> {day.userEdited ? 'Your edits are saved in this draft' : 'Leave room to wander'}</span><span className="day-tip">Edit stop notes any time</span></div>
              </div>}
            </section>

            <aside className="right-rail">
              <section className={`budget-card card ${sanity.overBudget ? 'budget-over' : ''}`} id="budget-card"><div className="card-title-row"><div><div className="section-kicker">MONEY, MADE CLEAR</div><h2>Budget snapshot</h2></div><button className="more-button" aria-label="Budget details">···</button></div><div className="budget-total"><strong>{formatMoney(sanity.total, request.currency)}</strong><span>estimated total</span></div><div className="budget-meter"><span style={{ width: `${Math.min(100, request.budget ? sanity.total / request.budget * 100 : 0)}%` }} /></div><div className="budget-limit"><span>Trip budget</span><strong>{formatMoney(request.budget, request.currency)}</strong></div>{sanity.overBudget && <div className="budget-warning">Estimate is {formatMoney(sanity.total - request.budget, request.currency)} over your budget.</div>}<div className="cost-list">{trip.costs.map((line) => <div className="cost-row" key={line.category}><span className="cost-icon">{line.category === 'Stay' ? '⌂' : line.category === 'Food' ? '◒' : line.category === 'Activities' ? '✧' : '↗'}</span><span className="cost-name">{line.category}<small>Estimate</small></span><strong>{formatMoney(line.amount, request.currency)}</strong></div>)}</div><p className="budget-footnote">Synthetic group estimates. Flights, shopping, and booking fees aren’t included.</p></section>
              <section className="hotel-card card"><div className="hotel-image"><span className="hotel-stamp">STAY SUGGESTION</span><span className="hotel-illustration">⌂</span></div><div className="hotel-info"><div className="hotel-title-row"><h3>{trip.hotel.name}</h3><span className="confidence estimated"><i /> Estimate</span></div><p>{trip.hotel.area} <span>·</span> Suggested base</p><div className="hotel-price"><strong>{formatMoney(trip.hotel.nightly.value, request.currency)}</strong><span> / night <i>· demo estimate</i></span></div><div className="hotel-unavailable">No property search connected</div></div></section>
              <section className="check-card card"><div className="check-heading"><span className="check-spark">✧</span><div><h3>Trip sanity check</h3><p>Little checks for a smoother trip.</p></div></div><div className="check-list">{sanity.checks.slice(0, 3).map((check, index) => <div className="check-item" key={`${check.dayId}-${index}`}><span className={check.level === 'watch' ? 'check-dot warning' : 'check-dot'}>{check.level === 'watch' ? '!' : '✓'}</span><span>{check.message}</span></div>)}{sanity.overBudget && <div className="check-item"><span className="check-dot warning">!</span><span>Current budget estimate is above the amount you entered.</span></div>}<div className="check-item"><span className="confidence unavailable"><i /> Unavailable</span><span>Live travel times, opening hours, and ratings aren’t connected.</span></div></div><div className="check-disclaimer">Suggestions are heuristic. Confirm routes and venue details directly.</div></section>
            </aside>
          </div>
          <footer className="page-footer"><span>Made for the curious, with a little help from AI.</span><span><span className="confidence estimated"><i /> Synthetic demo data</span><span className="footer-divider">·</span> Nothing here is live-verified.</span></footer>
        </div>
      </main>

      {showPlanner && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowPlanner(false) }}><section className="planner-modal" role="dialog" aria-modal="true" aria-labelledby="planner-title"><button className="modal-close" onClick={() => setShowPlanner(false)} aria-label="Close planner">×</button><div className="eyebrow"><span className="eyebrow-line" /> START WITH THE GOOD STUFF</div><h2 id="planner-title">Where are you headed?</h2><p className="modal-intro">A few details help shape a trip that feels like yours.</p><form onSubmit={createPlan}><div className="form-grid"><label>Leaving from<input required value={request.origin} onChange={(e) => patchRequest('origin', e.target.value)} placeholder="e.g. New York" /></label><label>Destination<input required value={request.destination} onChange={(e) => patchRequest('destination', e.target.value)} placeholder="e.g. Lisbon, Portugal" /></label><label>Start date<input type="date" value={request.startDate} onChange={(e) => patchRequest('startDate', e.target.value)} /></label><label>Trip length<select value={request.duration} onChange={(e) => patchRequest('duration', Number(e.target.value))}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} days</option>)}</select></label><label>Travelers<input type="number" min="1" max="20" value={request.travelers} onChange={(e) => patchRequest('travelers', Number(e.target.value))} /></label><label>Currency<select value={request.currency} onChange={(e) => patchRequest('currency', e.target.value)}>{['INR', 'USD', 'EUR', 'GBP'].map((currency) => <option key={currency} value={currency}>{currency}</option>)}</select></label><label>Budget ({request.currency})<input type="number" min="0" value={request.budget} onChange={(e) => patchRequest('budget', Number(e.target.value))} /></label></div><fieldset className="interest-field"><legend>What are you into?</legend><div className="interest-pills">{interestOptions.map((interest) => <button type="button" key={interest} onClick={() => toggleInterest(interest)} className={request.interests.includes(interest) ? 'chosen' : ''}>{interest}</button>)}</div></fieldset><label className="requirements-field">Anything we should know? <span>Optional</span><textarea value={request.requirements} onChange={(e) => patchRequest('requirements', e.target.value)} placeholder="Accessibility needs, dietary preferences, or a slower pace…" /></label><div className="privacy-note"><span>♧</span> Your trip details stay in this browser. Demo mode sends nothing to a service.</div><button className="button primary create-button" type="submit">Create my itinerary <span>→</span></button></form></section></div>}
      {toast && <div className="toast" role="status">✓ &nbsp;{toast}</div>}
    </div>
  )
}

export default App
