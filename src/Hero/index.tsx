import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Compass, Layers, UserRound, LifeBuoy, Quote } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { CtaBand } from '../shared/fashi/CtaBand'
import { Button, Eyebrow, Reveal } from '../shared/fashi/ui'
import { DESTINATIONS, IMAGES, PACKAGES, SERVICES, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Home(props: Props) {
  const { showTestimonials, showNewsletter, onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()

  return (
    <div className="bg-white font-sans text-ink">
      <SiteHeader current="home" onNavigate={onNavigate} overlay />

      <main>
        {/* A · Hero */}
        <section className="relative isolate flex min-h-160 items-end overflow-hidden bg-navy-deep md:min-h-190">
          <img
            src={IMAGES.hero}
            alt="Aerial view of overwater villas on a turquoise tropical coastline at sunset"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[rgba(15,42,63,0.45)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(to_top,rgba(15,42,63,0.85),transparent)]" />

          <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-40 sm:px-8 md:pb-32">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-3xl"
            >
              <Eyebrow tone="dark">Explore the world with Fashi</Eyebrow>
              <h1 className="mt-5 font-serif text-5xl font-semibold leading-[0.98] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
                Your Journey Begins With Fashi.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                From flights and holiday experiences to visa assistance and international travel planning, we're here to
                help you make every journey count.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button onClick={() => onNavigate?.('contact')}>
                  Plan Your Trip <ArrowRight size={16} />
                </Button>
                <Button variant="outline-light" onClick={() => onNavigate?.('services')}>
                  Explore Our Services
                </Button>
              </div>
            </motion.div>
          </div>

          <a
            href="#intro"
            aria-label="Scroll to content"
            className="absolute bottom-8 right-5 hidden flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 sm:right-8 md:flex"
          >
            Scroll
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={18} />
            </motion.span>
          </a>
        </section>

        {/* B · Introduction */}
        <section id="intro" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.05fr] lg:gap-20">
            <Reveal className="order-2 md:order-1">
              <div className="relative">
                <img
                  src={IMAGES.intro}
                  alt="A traveller looking out of an aircraft window over the clouds at sunrise"
                  className="aspect-4/5 w-full rounded-2xl object-cover"
                />
                <div className="absolute -bottom-6 -right-4 hidden w-48 rounded-xl bg-navy p-5 text-white sm:block md:-right-8">
                  <p className="font-serif text-2xl leading-tight">Seven services.</p>
                  <p className="mt-1 text-xs text-white/70">One point of contact.</p>
                </div>
              </div>
            </Reveal>
            <Reveal className="order-1 md:order-2" delay={0.05}>
              <Eyebrow>Travel made simple</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
                More Than Just Getting You There.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                Every journey comes with a story. At Fashi Travels, we aim to make planning yours easier by bringing
                together essential travel services and personalised assistance under one roof.
              </p>
              <div className="mt-8">
                <Button variant="outline-dark" onClick={() => onNavigate?.('about')}>
                  About Fashi Travels <ArrowRight size={16} />
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* C · Services */}
        <section className="bg-ivory py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal className="flex flex-col pb-6 sm:col-span-2 lg:col-span-1 lg:pb-0 lg:pr-4">
                <Eyebrow>Our services</Eyebrow>
                <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy lg:text-[42px]">
                  Everything You Need for Your Next Journey.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">
                  Explore our range of travel services designed to help you plan, prepare and experience your next
                  adventure.
                </p>
              </Reveal>
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={Math.min(i * 0.04, 0.2)} className="h-full">
                  <button
                    type="button"
                    onClick={() => onNavigate?.('services', { service: s.title })}
                    className="group flex h-full w-full flex-col rounded-2xl bg-white p-7 text-left ring-1 ring-line transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(23,59,86,0.35)]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
                      <s.icon size={20} />
                    </span>
                    <h3 className="mt-6 font-serif text-2xl font-semibold text-navy">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
                    <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
                      Learn more
                      <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* D · Destinations */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Featured destinations</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl">
                Where Would You Like to Go?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                From vibrant cities to relaxing escapes, discover destinations that inspire your next adventure.
              </p>
            </div>
            <Button variant="outline-dark" onClick={() => onNavigate?.('destinations')}>
              All destinations <ArrowRight size={16} />
            </Button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d, i) => (
              <Reveal key={d.city} delay={Math.min(i * 0.04, 0.2)} className={i === 0 ? 'lg:row-span-2' : ''}>
                <button
                  type="button"
                  onClick={() => onNavigate?.('contact', { destination: `${d.city}, ${d.country}` })}
                  className={`group relative block w-full overflow-hidden rounded-2xl text-left ${
                    i === 0 ? 'aspect-4/5 lg:aspect-auto lg:h-full' : 'aspect-4/5 lg:aspect-16/11'
                  }`}
                >
                  <img
                    src={d.image}
                    alt={d.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,42,63,0.82),rgba(15,42,63,0)_60%)]" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{d.country}</p>
                      <h3 className="mt-1 font-serif text-3xl font-semibold text-white">{d.city}</h3>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-gold group-hover:text-navy-deep">
                      Explore <ArrowUpRight size={14} />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">
            Destinations shown are illustrative. Ask us about availability for your travel dates.
          </p>
        </section>

        {/* E · Why choose us */}
        <section className="bg-navy text-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <Reveal>
              <Eyebrow tone="dark">Why choose us</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
                Travel With Confidence.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
                Planning a journey should feel exciting, not overwhelming. Our goal is to make your travel experience
                more convenient through accessible travel services and dedicated assistance.
              </p>
            </Reveal>
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.05} className="border-t border-white/15 pt-7">
                  <w.icon size={22} className="text-gold" />
                  <h3 className="mt-5 font-serif text-2xl font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{w.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* F · Packages */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Travel inspiration</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl">
                Find Your Next Escape.
              </h2>
            </div>
            <Button variant="outline-dark" onClick={() => onNavigate?.('packages')}>
              View all packages <ArrowRight size={16} />
            </Button>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.slice(0, 4).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="h-full">
                <article className="flex h-full flex-col">
                  <div className="overflow-hidden rounded-2xl">
                    <img src={p.image} alt={p.alt} className="aspect-4/3 w-full object-cover" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{p.destination}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('contact', { service: 'Holiday Packages', destination: p.destination, message: `I'd like details about the ${p.title} package.` })}
                    className="group mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy"
                  >
                    Request Package Details
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* G · CTA */}
        <CtaBand onNavigate={onNavigate} />

        {/* H · Testimonials (placeholders) */}
        {showTestimonials && (
          <section className="bg-ivory py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal className="max-w-2xl">
                <Eyebrow>What travellers say</Eyebrow>
                <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl">
                  In Their Own Words.
                </h2>
                <p className="mt-4 text-sm text-muted">
                  Sample layout only. These slots will be filled with verified customer reviews supplied by Fashi
                  Travels.
                </p>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <figure
                    key={n}
                    className="flex flex-col rounded-2xl border border-dashed border-gold-dark/50 bg-white/60 p-7"
                  >
                    <Quote size={22} className="text-gold" />
                    <blockquote className="mt-4 font-serif text-xl italic leading-snug text-ink/50">
                      Verified customer testimonial to be added here.
                    </blockquote>
                    <figcaption className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      Sample placeholder {n}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* I · Newsletter */}
        {showNewsletter && <Newsletter />}
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  showTestimonials: true,
  showNewsletter: true,
}

export const argTypes = {
  showTestimonials: { control: 'boolean' },
  showNewsletter: { control: 'boolean' },
}

const WHY = [
  {
    icon: Compass,
    title: 'Convenient Travel Planning',
    body: 'Share your plans once and we help organise the details, so preparing for a trip takes less of your time.',
  },
  {
    icon: Layers,
    title: 'Multiple Travel Services',
    body: 'Flights, visas, hotels, holidays and more, arranged together rather than across separate providers.',
  },
  {
    icon: UserRound,
    title: 'Personalised Assistance',
    body: 'Plans shaped around your dates, budget and reason for travelling, not a one-size-fits-all itinerary.',
  },
  {
    icon: LifeBuoy,
    title: 'Support Throughout Your Journey',
    body: 'Someone to ask from your first enquiry to the day you travel, whenever a question comes up.',
  },
]

function Newsletter() {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState<string | null>(null)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setNote('Please enter a valid email address.')
      return
    }
    setNote('Prototype only: newsletter sign-up will be connected once an email service is chosen. Nothing was submitted.')
  }
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">Stay Inspired. Stay Informed.</h2>
          <p className="mt-3 max-w-md text-base text-muted">
            Get travel inspiration, destination ideas and updates delivered to your inbox.
          </p>
        </div>
        <form onSubmit={submit} noValidate className="w-full">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full border border-line bg-ivory px-5 py-3 text-sm outline-none transition-colors duration-150 focus:border-navy"
            />
            <Button type="submit" variant="navy">
              Subscribe
            </Button>
          </div>
          {note && (
            <p role="status" className="mt-3 text-sm text-muted">
              {note}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
