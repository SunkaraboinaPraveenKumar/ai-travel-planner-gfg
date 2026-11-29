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
  aliases?: string[]
  categories: DestinationCategory[]
  image: string
  imageAlt: string
  imageSource: string
  imageCredit: string
  imageLicense: string
  days: typeof genericDays
}

export type DestinationCategory = 'Metro cities' | 'Sacred journeys' | 'Heritage & architecture' | 'Beaches & coast' | 'Waterfalls' | 'Mountains & nature'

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
  { title: 'Temple & museum', transfer: 'Use a live map to choose a practical order based on where you are staying.', stops: [
    makeStop('govind-dev-ji', 'Govind Dev Ji Temple', 'City Palace complex', 'Sacred place', 'A Hindu temple dedicated to Krishna; visit respectfully and follow current worship-site guidance.', 0),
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

const delhiDays = [
  { title: 'Old Delhi & the Red Fort', transfer: 'Old Delhi can be crowded. Check a live map and current visitor guidance before choosing the order.', stops: [makeStop('red-fort', 'Red Fort', 'Old Delhi', 'Monument', 'Explore the historic complex; check current entry and visitor arrangements with official sources.', 0), makeStop('jama-masjid', 'Jama Masjid area', 'Old Delhi', 'Sacred place & architecture', 'Visit respectfully and check local visitor guidance, including any access requirements.', 0), makeStop('chandni-chowk', 'Chandni Chowk', 'Old Delhi', 'Market & food', 'Leave a flexible window for the lanes and a meal that fits your group.', 0)] },
  { title: 'Central Delhi landmarks', transfer: 'Central and Old Delhi are separate clusters; confirm traffic and route before combining stops.', stops: [makeStop('humayun', 'Humayun’s Tomb', 'Nizamuddin', 'Monument', 'A major garden-tomb complex; current hours and entry details are unavailable.', 0), makeStop('lotus-temple', 'Lotus Temple', 'Kalkaji', 'Sacred place & architecture', 'A place of worship open to visitors under venue guidance; check current access details.', 0)] },
]

const hyderabadDays = [
  { title: 'Charminar & the old city', transfer: 'Keep this day around the old-city area and check current traffic locally.', stops: [makeStop('charminar', 'Charminar', 'Old City', 'Monument', 'Explore the landmark exterior and surrounding lanes; visitor access details are not live-checked.', 0), makeStop('mecca-masjid', 'Mecca Masjid', 'Old City', 'Sacred place', 'Visit respectfully and follow current worship-site visitor guidance.', 0), makeStop('laad-bazaar', 'Laad Bazaar', 'Near Charminar', 'Market & food', 'Browse at your own pace and choose food locally.', 0)] },
  { title: 'Fort & city views', transfer: 'Golconda Fort is a separate cluster from the Old City; check live routing before travel.', stops: [makeStop('golconda', 'Golconda Fort', 'Golconda', 'Fort & architecture', 'Allow a flexible visit and check official visitor information; no timings are supplied here.', 0), makeStop('hussain-sagar', 'Hussain Sagar waterfront', 'Tank Bund', 'Waterfront', 'An open-air option; check local conditions and access before setting out.', 0)] },
]

const chennaiDays = [
  { title: 'Mylapore & the coast', transfer: 'Group Mylapore and the nearby coast thoughtfully; confirm local traffic and venue guidance.', stops: [makeStop('kapaleeshwarar', 'Kapaleeshwarar Temple', 'Mylapore', 'Sacred place & architecture', 'A major Shiva temple; visit respectfully and verify current worship and visitor guidance.', 0), makeStop('marina', 'Marina Beach', 'Triplicane waterfront', 'Beach & open air', 'A long urban shoreline for a flexible walk; follow local safety advice near the water.', 0)] },
  { title: 'Fort St George & city culture', transfer: 'Use a live map to plan between Fort St George and other city districts.', stops: [makeStop('fort-st-george', 'Fort St George', 'George Town', 'Historic construction', 'Explore the historic site and museum options; current visitor details are unavailable.', 0), makeStop('san-thome', 'San Thome Basilica area', 'Santhome', 'Sacred place & architecture', 'A significant religious landmark; check venue guidance and opening details directly.', 0)] },
]

const goaDays = [
  { title: 'Beach day at an easy pace', transfer: 'Choose one coastal stretch for the day. Local beach conditions and transport times are unavailable.', stops: [makeStop('colva-beach', 'Colva Beach', 'South Goa coast', 'Beach & open air', 'Enjoy the shore while following local swimming and safety guidance.', 0), makeStop('benaulim', 'Benaulim beach area', 'South Goa coast', 'Beach & food', 'Leave room for a break and choose food locally.', 0)] },
  { title: 'Old Goa heritage', transfer: 'Old Goa and the beach belt are separate areas; check a live route before combining.', stops: [makeStop('basilica-bom-jesus', 'Basilica of Bom Jesus', 'Old Goa', 'Sacred place & architecture', 'Visit respectfully and confirm current access guidance with the venue.', 0), makeStop('se-cathedral', 'Sé Cathedral', 'Old Goa', 'Historic construction', 'A historic church complex; current opening and entry details are not live-checked.', 0)] },
]

const amritsarDays = [
  { title: 'Sri Harmandir Sahib & the old city', transfer: 'Give this sacred site an unhurried visit and follow local visitor guidance.', stops: [makeStop('harmandir-sahib', 'Sri Harmandir Sahib (Golden Temple)', 'Amritsar old city', 'Sacred place', 'A revered Sikh gurdwara. Visitors should follow site etiquette and current guidance; access details are not live-checked.', 0), makeStop('partition-museum', 'Partition Museum', 'Town Hall', 'Museum & history', 'A museum option for deeper regional history; verify current visitor details directly.', 0)] },
  { title: 'Heritage & local flavors', transfer: 'Keep an onward-travel buffer and verify routes locally.', stops: [makeStop('jallianwala', 'Jallianwala Bagh', 'Near Harmandir Sahib', 'Memorial & history', 'A memorial garden; visit with care and check current site arrangements.', 0), makeStop('amritsar-food', 'Amritsar food stop', 'Choose near your route', 'Food', 'Choose a meal that fits your dietary needs; prices are not verified.', 0)] },
]

const shillongDays = [
  { title: 'Shillong city & nearby falls', transfer: 'Waterfall access depends on current road and weather conditions. Check locally before setting out.', stops: [makeStop('elephant-falls', 'Elephant Falls', 'Shillong outskirts', 'Waterfall & nature', 'A multi-tier waterfall near Shillong; confirm current access and conditions before visiting.', 0), makeStop('wards-lake', 'Ward’s Lake', 'Shillong city', 'Lake & gardens', 'A gentle city-side nature break; venue details are not live-checked.', 0)] },
  { title: 'Sohra waterfall country', transfer: 'Sohra is a separate trip from central Shillong. Check the route and weather; no travel time is estimated.', stops: [makeStop('nohkalikai', 'Nohkalikai Falls', 'Sohra (Cherrapunji)', 'Waterfall & mountains', 'A major plunge waterfall near Sohra; viewpoints and access can depend on weather and local conditions.', 0), makeStop('seven-sisters', 'Nohsngithiang (Seven Sisters) Falls', 'Sohra', 'Waterfall & mountains', 'A dramatic regional waterfall; verify viewpoint access and weather locally.', 0)] },
]

const dharamshalaDays = [
  { title: 'Dharamshala & the foothills', transfer: 'Mountain weather can change conditions. Check local advisories and transport before setting out.', stops: [makeStop('bhagsu', 'Bhagsu Nag Temple & waterfall trail', 'McLeod Ganj area', 'Sacred place & nature', 'A temple and nearby nature walk; trail access and conditions are not live-checked.', 0), makeStop('dal-lake', 'Dal Lake, Dharamshala', 'Naddi road', 'Lake & mountains', 'A small mountain-side lake stop; check local conditions and access.', 0)] },
  { title: 'Monastery & mountain views', transfer: 'Keep plans flexible for weather and elevation; route times are unavailable.', stops: [makeStop('tsuglagkhang', 'Tsuglagkhang Complex', 'McLeod Ganj', 'Sacred place & culture', 'A Tibetan Buddhist complex; visit respectfully and follow current site guidance.', 0), makeStop('naddi', 'Naddi viewpoint area', 'Naddi', 'Mountains & nature', 'Take in the mountain landscape when conditions allow; visibility is weather-dependent.', 0)] },
]

const bengaluruDays = [
  { title: 'Palace Road & the garden city', transfer: 'Bengaluru traffic varies. Keep this a flexible city-center loop and verify routes live.', stops: [makeStop('bangalore-palace', 'Bengaluru Palace', 'Vasanth Nagar', 'Heritage & architecture', 'Explore the palace area; current entry and access information are unavailable.', 0), makeStop('cubbon-park', 'Cubbon Park', 'Central Bengaluru', 'Garden & nature', 'A central green-space option; check local conditions and access.', 0), makeStop('ngma', 'National Gallery of Modern Art', 'Palace Road', 'Museum & art', 'An indoor culture option; verify current visitor information directly.', 0)] },
  { title: 'Lalbagh & local food', transfer: 'Lalbagh is in South Bengaluru; check traffic before combining it with distant neighborhoods.', stops: [makeStop('lalbagh', 'Lalbagh Botanical Garden', 'South Bengaluru', 'Garden & nature', 'A large botanical garden; verify current access guidance with the venue.', 0), makeStop('vidhana-soudha', 'Vidhana Soudha exterior', 'Central Bengaluru', 'Civic architecture', 'View the public exterior respectfully; entry to government buildings is not implied.', 0), makeStop('bengaluru-food', 'Bengaluru food stop', 'Choose near your route', 'Food', 'Pick local dishes and a restaurant that fits your needs; prices are unavailable.', 0)] },
]

const kolkataDays = [
  { title: 'Maidan & monumental Kolkata', transfer: 'Keep the central landmarks together and check live traffic around the Maidan.', stops: [makeStop('victoria-memorial', 'Victoria Memorial', 'Maidan', 'Museum & architecture', 'A major city landmark and museum; current ticket and opening information are unavailable.', 0), makeStop('st-pauls', 'St Paul’s Cathedral', 'Maidan', 'Sacred place & architecture', 'A place of worship; check current service and visitor guidance before visiting.', 0), makeStop('eden-gardens', 'Eden Gardens area', 'B.B.D. Bagh', 'City landmark', 'A city landmark area; event access is not implied.', 0)] },
  { title: 'Riverfront & sacred north Kolkata', transfer: 'Dakshineswar is north of the central cluster. Use a live map and plan a separate outing.', stops: [makeStop('prinsep-ghat', 'Prinsep Ghat', 'Hooghly riverfront', 'Riverfront & architecture', 'A flexible riverside walk; local conditions are not connected.', 0), makeStop('dakshineswar', 'Dakshineswar Kali Temple', 'Dakshineswar', 'Sacred place & architecture', 'A Hindu temple and place of worship; follow current site guidance and visit respectfully.', 0)] },
]

const ahmedabadDays = [
  { title: 'Sabarmati & the old city', transfer: 'Keep the riverfront and old-city visits flexible; confirm routes and current access locally.', stops: [makeStop('sabarmati-ashram', 'Sabarmati Gandhi Ashram', 'Sabarmati riverbank', 'History & architecture', 'A historic site connected with India’s independence movement; check current visitor guidance directly.', 0), makeStop('sabarmati-riverfront', 'Sabarmati Riverfront', 'Sabarmati', 'Riverfront & open air', 'A city waterfront walk; current access and conditions are not live-checked.', 0)] },
  { title: 'Stepwell & heritage', transfer: 'Adalaj is outside central Ahmedabad. Check live routing and site details before planning the outing.', stops: [makeStop('adalaj-stepwell', 'Adalaj Stepwell', 'Adalaj', 'Historic construction', 'A historic stepwell north of the city; verify access with current local sources.', 0), makeStop('kankaria-lake', 'Kankaria Lake area', 'Maninagar', 'Lake & open air', 'A flexible urban lake visit; check current access and local conditions.', 0)] },
]

const puneDays = [
  { title: 'Peshwa-era Pune', transfer: 'Keep the old-city stops together and check current visitor information and local traffic.', stops: [makeStop('shaniwar-wada', 'Shaniwar Wada', 'Shaniwar Peth', 'Historic construction', 'Explore the historic fortification; confirm current access and visitor guidance directly.', 0), makeStop('dagdusheth', 'Dagdusheth Halwai Ganpati Temple', 'Budhwar Peth', 'Sacred place & architecture', 'A Hindu temple; visit respectfully and follow current site guidance.', 0)] },
  { title: 'Cave temple & city gardens', transfer: 'Pataleshwar and central garden stops may need separate time; check live routes before combining.', stops: [makeStop('pataleshwar', 'Pataleshwar Cave Temple', 'Jangli Maharaj Road', 'Sacred place & architecture', 'A rock-cut Shiva temple; verify current access and worship-site guidance.', 0), makeStop('aga-khan-palace', 'Aga Khan Palace', 'Yerawada', 'History & architecture', 'A significant site in India’s independence history; check visitor information directly.', 0)] },
]

const tirupatiDays = [
  { title: 'Tirumala temple visit', transfer: 'Tirumala is a hilltop destination. Confirm official travel, darshan, and access guidance before the visit; no timings are estimated here.', stops: [makeStop('sri-venkateswara', 'Sri Venkateswara Swamy Vaari Temple', 'Tirumala', 'Sacred place', 'A major Hindu pilgrimage site. Follow current TTD guidance and visit respectfully; no queue or access details are live-connected.', 0), makeStop('swami-pushkarini', 'Swami Pushkarini', 'Temple complex, Tirumala', 'Sacred place', 'A sacred water tank by the temple; follow current site guidance.', 0)] },
  { title: 'Foothills & a flexible day', transfer: 'Keep the schedule flexible for hill travel, weather, and local guidance.', stops: [makeStop('kapila-theertham', 'Kapila Theertham', 'Tirupati foothills', 'Sacred place & waterfall', 'A temple and waterfall setting; check current local access and conditions.', 0), makeStop('tirupati-local', 'Tirupati town break', 'Central Tirupati', 'Local food', 'Choose a meal that fits your group and dietary needs; prices are not connected.', 0)] },
]

const guides: DestinationGuide[] = [
  { city: 'Jaipur', state: 'Rajasthan', categories: ['Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg/960px-Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg', imageAlt: 'Hawa Mahal facade in Jaipur', imageSource: 'https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg', imageCredit: 'A.Savin, Wikipedia', imageLicense: 'Free Art License (FAL)', days: jaipurDays },
  { city: 'Agra', state: 'Uttar Pradesh', categories: ['Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Taj_Mahal%2C_Agra%2C_India_edit2.jpg/960px-Taj_Mahal%2C_Agra%2C_India_edit2.jpg', imageAlt: 'Taj Mahal and its garden in Agra', imageSource: 'https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg', imageCredit: 'Yann Forget; edited by King of Hearts, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: agraDays },
  { city: 'Varanasi', state: 'Uttar Pradesh', categories: ['Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Munshi_Ghat_in_Varanasi.jpg', imageAlt: 'Munshi Ghat on the Ganges in Varanasi', imageSource: 'https://commons.wikimedia.org/wiki/File:Munshi_Ghat_in_Varanasi.jpg', imageCredit: 'Patrick Barry, Wikimedia Commons', imageLicense: 'CC BY-SA 2.0', days: varanasiDays },
  { city: 'Mumbai', state: 'Maharashtra', categories: ['Metro cities', 'Beaches & coast', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Mumbai_03-2016_31_Gateway_of_India.jpg/960px-Mumbai_03-2016_31_Gateway_of_India.jpg', imageAlt: 'Gateway of India at the Mumbai waterfront', imageSource: 'https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_31_Gateway_of_India.jpg', imageCredit: 'A.Savin, Wikipedia', imageLicense: 'Free Art License (FAL)', days: mumbaiDays },
  { city: 'Delhi', state: 'Delhi', categories: ['Metro cities', 'Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Red_Fort%2C_India.jpg/960px-Red_Fort%2C_India.jpg', imageAlt: 'Red Fort in Delhi', imageSource: 'https://commons.wikimedia.org/wiki/File:Red_Fort,_India.jpg', imageCredit: 'Chayandas0308, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: delhiDays },
  { city: 'Hyderabad', state: 'Telangana', categories: ['Metro cities', 'Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Charminar_at_Hyderabad_Telangana_India.jpg/960px-Charminar_at_Hyderabad_Telangana_India.jpg', imageAlt: 'Charminar in Hyderabad', imageSource: 'https://commons.wikimedia.org/wiki/File:Charminar_at_Hyderabad_Telangana_India.jpg', imageCredit: 'Kavali Chandrakanth KCK, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: hyderabadDays },
  { city: 'Chennai', state: 'Tamil Nadu', categories: ['Metro cities', 'Sacred journeys', 'Beaches & coast', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/The_Kapaleeshwarar_Temple_in_Chennai.jpg/960px-The_Kapaleeshwarar_Temple_in_Chennai.jpg', imageAlt: 'Kapaleeshwarar Temple gopuram in Chennai', imageSource: 'https://commons.wikimedia.org/wiki/File:The_Kapaleeshwarar_Temple_in_Chennai.jpg', imageCredit: 'Dassap, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: chennaiDays },
  { city: 'Goa', state: 'Goa', categories: ['Beaches & coast', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Goa_Beach.jpg/960px-Goa_Beach.jpg', imageAlt: 'Beach on the coast of Goa', imageSource: 'https://commons.wikimedia.org/wiki/File:Goa_Beach.jpg', imageCredit: 'Harish 1073, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: goaDays },
  { city: 'Amritsar', state: 'Punjab', categories: ['Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sarovar_and_the_Golden_Temple.jpg/960px-Sarovar_and_the_Golden_Temple.jpg', imageAlt: 'Sri Harmandir Sahib reflected in the Sarovar in Amritsar', imageSource: 'https://commons.wikimedia.org/wiki/File:Sarovar_and_the_Golden_Temple.jpg', imageCredit: 'Ken Wieland, Wikimedia Commons', imageLicense: 'CC BY-SA 2.0', days: amritsarDays },
  { city: 'Shillong', state: 'Meghalaya', aliases: ['Sohra', 'Cherrapunji'], categories: ['Waterfalls', 'Mountains & nature'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Nohkalikai_falls%2C_Meghalaya.jpg/960px-Nohkalikai_falls%2C_Meghalaya.jpg', imageAlt: 'Nohkalikai Falls near Sohra in Meghalaya', imageSource: 'https://commons.wikimedia.org/wiki/File:Nohkalikai_falls,_Meghalaya.jpg', imageCredit: 'Rupak Sarkar, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: shillongDays },
  { city: 'Dharamshala', state: 'Himachal Pradesh', categories: ['Sacred journeys', 'Mountains & nature'], image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dharamshala,_Himachal_Pradesh_DSC07279.jpg?width=960', imageAlt: 'Landscape near Dharamshala in Himachal Pradesh', imageSource: 'https://commons.wikimedia.org/wiki/File:Dharamshala,_Himachal_Pradesh_DSC07279.jpg', imageCredit: 'Manoj Karingamadathil, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: dharamshalaDays },
  { city: 'Bengaluru', state: 'Karnataka', aliases: ['Bangalore'], categories: ['Metro cities', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Bengaluru_Palace.jpg/960px-Bengaluru_Palace.jpg', imageAlt: 'Bengaluru Palace in Karnataka', imageSource: 'https://commons.wikimedia.org/wiki/File:Bengaluru_Palace.jpg', imageCredit: 'Shubham Shah, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: bengaluruDays },
  { city: 'Kolkata', state: 'West Bengal', categories: ['Metro cities', 'Sacred journeys', 'Heritage & architecture'], image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Victoria_Memorial_Kolkata.jpg/960px-Victoria_Memorial_Kolkata.jpg', imageAlt: 'Victoria Memorial in Kolkata', imageSource: 'https://commons.wikimedia.org/wiki/File:Victoria_Memorial_Kolkata.jpg', imageCredit: 'Milton Bain, Wikimedia Commons', imageLicense: 'CC BY-SA 3.0', days: kolkataDays },
  { city: 'Ahmedabad', state: 'Gujarat', categories: ['Metro cities', 'Heritage & architecture'], image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sabarmati_Riverfront_in_Ahmedabad.jpg?width=960', imageAlt: 'Sabarmati Riverfront in Ahmedabad', imageSource: 'https://commons.wikimedia.org/wiki/File:Sabarmati_Riverfront_in_Ahmedabad.jpg', imageCredit: 'Shashirupapara, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: ahmedabadDays },
  { city: 'Pune', state: 'Maharashtra', categories: ['Metro cities', 'Sacred journeys', 'Heritage & architecture'], image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shaniwar_Wada_Fort_Pune.jpg?width=960', imageAlt: 'Shaniwar Wada fort in Pune', imageSource: 'https://commons.wikimedia.org/wiki/File:Shaniwar_Wada_Fort_Pune.jpg', imageCredit: 'Rahul Soni 23, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: puneDays },
  { city: 'Tirupati', state: 'Andhra Pradesh', categories: ['Sacred journeys', 'Mountains & nature'], image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tirumala_Temple_989.jpg?width=960', imageAlt: 'Tirumala temple on the hills near Tirupati', imageSource: 'https://commons.wikimedia.org/wiki/File:Tirumala_Temple_989.jpg', imageCredit: 'Phanidharvaranasi, Wikimedia Commons', imageLicense: 'CC BY-SA 4.0', days: tirupatiDays },
]

export const listDestinationGuides = () => guides

export const getDestinationGuide = (destination: string): DestinationGuide | undefined => {
  const destinationWords = destination.toLowerCase().split(/[^a-z]+/).filter(Boolean)
  return guides.find((guide) => {
    return [guide.city, ...(guide.aliases ?? [])].some((name) => {
      const cityWords = name.toLowerCase().split(/[^a-z]+/).filter(Boolean)
      return destinationWords.some((_, start) => cityWords.every((word, index) => destinationWords[start + index] === word))
    })
  })
}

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

