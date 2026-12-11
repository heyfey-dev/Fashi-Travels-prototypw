import {
  Plane,
  FileCheck2,
  Palmtree,
  GraduationCap,
  Truck,
  BedDouble,
  Moon,
  type LucideIcon,
} from 'lucide-react'

export type PageKey = 'home' | 'about' | 'services' | 'destinations' | 'packages' | 'contact'

export type Prefill = { service?: string; destination?: string; message?: string }

export type Navigate = (page: PageKey, prefill?: Prefill) => void

export const NAV: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About Us' },
  { key: 'services', label: 'Services' },
  { key: 'destinations', label: 'Destinations' },
  { key: 'packages', label: 'Travel Packages' },
  { key: 'contact', label: 'Contact' },
]

/** Placeholder until the owner supplies the verified WhatsApp business number. */
export const WHATSAPP_URL = 'https://wa.me/0000000000?text=Hello%20Fashi%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip.'

export const CONTACT = {
  phone: '[Official phone number]',
  email: '[Business email]',
  address: '[Office address]',
  hours: '[Opening hours]',
}

const CDN = 'https://cdn.magicpatterns.com/patterns/generated-images/'

export const IMAGES = {
  hero: CDN + '6f520858-f458-4b18-8673-588bbbcf3f8e.jpg',
  intro: CDN + 'b47d1fb0-8349-4257-a378-1c64446a5072.jpg',
  cta: CDN + '114be8fe-028f-4f45-9714-e4e6afe0c369.jpg',
  makkah: CDN + '6b508f3e-c673-4faf-9e45-6e734a0b8d95.jpg',
  dubai: CDN + '304827ad-346e-4cc9-a50c-91da5a816087.jpg',
  london: CDN + 'a375ac08-b511-4b6f-80c5-dd89caa1cb6a.jpg',
  paris: CDN + '2fa6df2f-81a3-44bd-8a46-ce88c07ac381.jpg',
  istanbul: CDN + 'e7fc744e-2008-4bb5-b74e-c66aafe099cb.jpg',
  maldives: CDN + '7b82a663-98d6-4f20-a31c-fca58f333e57.jpg',
  toronto: CDN + '5300f375-d696-4aaa-a527-d512a4376460.jpg',
}

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  short: string
  detail: string
  benefits: string[]
  image: string
  imageAlt: string
}

export const SERVICES: Service[] = [
  {
    slug: 'flights',
    title: 'Flight Bookings',
    icon: Plane,
    short: 'Assistance with domestic and international flight reservations.',
    detail:
      'Tell us where and when you want to travel and we will help you compare routes, airlines and fares, then handle the reservation so you can focus on the trip itself.',
    benefits: ['Domestic and international routes', 'Help comparing options and timings', 'One point of contact for changes'],
    image: IMAGES.cta,
    imageAlt: 'View of clouds and the horizon at dusk from an aircraft window',
  },
  {
    slug: 'visa',
    title: 'Visa Assistance',
    icon: FileCheck2,
    short: 'Guidance and support throughout the visa application process.',
    detail:
      'Visa requirements differ by destination and purpose of travel. We guide you through the documents, forms and appointments so your application is prepared with care.',
    benefits: ['Document checklists for your destination', 'Support with forms and appointments', 'Clear guidance at each stage'],
    image: IMAGES.london,
    imageAlt: 'Westminster and Big Ben across the River Thames in London',
  },
  {
    slug: 'holidays',
    title: 'Holiday Packages',
    icon: Palmtree,
    short: 'Discover carefully planned holiday experiences and travel packages.',
    detail:
      'From city breaks to island retreats, we put together holiday experiences around your dates, budget and travel style, combining flights, stays and activities.',
    benefits: ['Itineraries shaped around you', 'Flights and stays planned together', 'Ideas for every travel style'],
    image: IMAGES.maldives,
    imageAlt: 'Overwater villas and a wooden walkway over a turquoise Maldives lagoon',
  },
  {
    slug: 'study',
    title: 'Study Abroad',
    icon: GraduationCap,
    short: 'Travel and educational guidance for individuals exploring international study opportunities.',
    detail:
      'Studying abroad involves more than a plane ticket. We help prospective students understand the travel and preparation steps involved in moving to study overseas.',
    benefits: ['Travel planning for students', 'Guidance on preparation steps', 'Support for student visa journeys'],
    image: IMAGES.toronto,
    imageAlt: 'Toronto skyline and the CN Tower reflected in Lake Ontario at blue hour',
  },
  {
    slug: 'relocation',
    title: 'Relocation Assistance',
    icon: Truck,
    short: 'Support for individuals and families planning an international move.',
    detail:
      'Moving to a new country is a big step. We support individuals and families with the travel arrangements and planning that come with an international move.',
    benefits: ['Travel planning for the whole family', 'Help organising the move timeline', 'Guidance on entry requirements'],
    image: IMAGES.dubai,
    imageAlt: 'Downtown Dubai and the Burj Khalifa at dusk',
  },
  {
    slug: 'hotels',
    title: 'Hotel Reservations',
    icon: BedDouble,
    short: 'Find suitable accommodation for your next trip.',
    detail:
      'Whether you need a city hotel near your meetings or a resort for a slower pace, we help you find accommodation that suits your plans and preferences.',
    benefits: ['Options across budgets and styles', 'Stays matched to your itinerary', 'Help with special requests'],
    image: IMAGES.hero,
    imageAlt: 'Aerial view of an overwater resort on a tropical coastline at sunset',
  },
  {
    slug: 'hajj-umrah',
    title: 'Hajj and Umrah',
    icon: Moon,
    short: 'Assistance with pilgrimage travel arrangements and packages.',
    detail:
      'We assist pilgrims with travel arrangements for Hajj and Umrah, helping with the planning involved so you can focus on the spiritual purpose of your journey.',
    benefits: ['Pilgrimage travel arrangements', 'Help with required documentation', 'Planning support before you depart'],
    image: IMAGES.makkah,
    imageAlt: 'The Grand Mosque in Makkah at dusk',
  },
]

export type Destination = {
  city: string
  country: string
  image: string
  alt: string
  intro: string
  region: 'Middle East' | 'Europe' | 'Asia & Islands' | 'Americas'
}

export const DESTINATIONS: Destination[] = [
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    image: IMAGES.dubai,
    alt: 'Burj Khalifa and the Dubai skyline at dusk',
    intro: 'Skyline views, desert landscapes and world-class shopping in one modern city.',
    region: 'Middle East',
  },
  {
    city: 'London',
    country: 'United Kingdom',
    image: IMAGES.london,
    alt: 'Big Ben and the Houses of Parliament beside the River Thames',
    intro: 'Royal landmarks, museums and neighbourhoods with a character of their own.',
    region: 'Europe',
  },
  {
    city: 'Paris',
    country: 'France',
    image: IMAGES.paris,
    alt: 'The Eiffel Tower seen down a Parisian street at golden hour',
    intro: 'Boulevards, cafés and art at every turn in the City of Light.',
    region: 'Europe',
  },
  {
    city: 'Istanbul',
    country: 'Turkey',
    image: IMAGES.istanbul,
    alt: 'The Blue Mosque and the Bosphorus at sunset in Istanbul',
    intro: 'Where two continents meet, with bazaars, mosques and Bosphorus views.',
    region: 'Europe',
  },
  {
    city: 'Maldives',
    country: 'Indian Ocean',
    image: IMAGES.maldives,
    alt: 'Overwater villas over a clear turquoise lagoon in the Maldives',
    intro: 'Clear lagoons, quiet islands and overwater stays made for slowing down.',
    region: 'Asia & Islands',
  },
  {
    city: 'Toronto',
    country: 'Canada',
    image: IMAGES.toronto,
    alt: 'Toronto skyline and CN Tower reflected in the lake at night',
    intro: 'A welcoming, multicultural city on the shores of Lake Ontario.',
    region: 'Americas',
  },
]

export type Package = {
  title: string
  destination: string
  image: string
  alt: string
  description: string
}

export const PACKAGES: Package[] = [
  {
    title: 'Dubai City Escape',
    destination: 'Dubai, UAE',
    image: IMAGES.dubai,
    alt: 'Dubai skyline at dusk',
    description: 'A city break built around skyline views, souks and an evening in the desert.',
  },
  {
    title: 'Paris Holiday Experience',
    destination: 'Paris, France',
    image: IMAGES.paris,
    alt: 'Eiffel Tower at golden hour',
    description: 'Unhurried days between landmarks, galleries and riverside walks.',
  },
  {
    title: 'Maldives Island Retreat',
    destination: 'Maldives',
    image: IMAGES.maldives,
    alt: 'Maldives lagoon and overwater villas',
    description: 'A slower pace on the water, for honeymoons and quiet getaways.',
  },
  {
    title: 'London Discovery',
    destination: 'London, United Kingdom',
    image: IMAGES.london,
    alt: 'Westminster at sunrise',
    description: 'History, theatre and neighbourhood markets across the capital.',
  },
  {
    title: 'Istanbul Heritage Journey',
    destination: 'Istanbul, Turkey',
    image: IMAGES.istanbul,
    alt: 'Istanbul at sunset',
    description: 'Old city treasures, Bosphorus views and the flavours of two continents.',
  },
  {
    title: 'Toronto City Break',
    destination: 'Toronto, Canada',
    image: IMAGES.toronto,
    alt: 'Toronto skyline at night',
    description: 'Waterfront, food halls and day trips out to Niagara.',
  },
]
