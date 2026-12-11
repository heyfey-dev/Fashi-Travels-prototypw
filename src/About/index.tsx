import React from 'react'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { PageHero } from '../shared/fashi/PageHero'
import { CtaBand } from '../shared/fashi/CtaBand'
import { Button, Eyebrow, Placeholder, Reveal } from '../shared/fashi/ui'
import { IMAGES, SERVICES, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function About(props: Props) {
  const { showPlaceholders, onNavigate } = { ...args, ...props }

  return (
    <div className="bg-white font-sans text-ink">
      <SiteHeader current="about" onNavigate={onNavigate} overlay />
      <main>
        <PageHero
          eyebrow="About Fashi Travels"
          title="Making Every Journey Matter."
          description="Discover Fashi Travels and our commitment to helping travellers navigate their journeys with greater convenience and confidence."
          image={IMAGES.paris}
          imageAlt="A quiet Parisian street leading to the Eiffel Tower at golden hour"
        />

        {/* Who we are */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <Reveal>
              <Eyebrow>Who we are</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl">
                A travel agency built around the traveller.
              </h2>
            </Reveal>
            <Reveal delay={0.05} className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Fashi Travels is a travel agency offering a full range of travel and tourism services — from flight
                bookings and hotel reservations to visa assistance, study abroad and pilgrimage travel.
              </p>
              <p>
                We believe planning a trip should feel like the start of the journey, not an obstacle to it. That's why
                we bring the essential services together in one place, with a person to talk to at every step.
              </p>
              {showPlaceholders && (
                <p className="pt-2">
                  <Placeholder>Company background, founding story and location to be supplied by Fashi Travels</Placeholder>
                </p>
              )}
            </Reveal>
          </div>
        </section>

        {/* Mission & vision */}
        <section className="bg-ivory">
          <div className="mx-auto grid max-w-7xl md:grid-cols-2">
            <Reveal className="border-line px-5 py-16 sm:px-8 md:border-r md:py-24 lg:px-16">
              <Eyebrow>Our mission</Eyebrow>
              <p className="mt-6 font-serif text-3xl leading-snug text-navy sm:text-4xl">
                To make travel planning simpler and more accessible, by offering dependable services and personal
                guidance under one roof.
              </p>
            </Reveal>
            <Reveal delay={0.05} className="border-t border-line px-5 py-16 sm:px-8 md:border-t-0 md:py-24 lg:px-16">
              <Eyebrow>Our vision</Eyebrow>
              <p className="mt-6 font-serif text-3xl leading-snug text-navy sm:text-4xl">
                To be the travel partner people return to — for holidays, study, work, relocation and pilgrimage alike.
              </p>
              {showPlaceholders && (
                <p className="mt-6">
                  <Placeholder>Final mission and vision wording to be approved by the owner</Placeholder>
                </p>
              )}
            </Reveal>
          </div>
        </section>

        {/* What we do */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <Reveal>
              <img
                src={IMAGES.istanbul}
                alt="Istanbul's skyline and the Bosphorus at sunset"
                className="aspect-4/5 w-full rounded-2xl object-cover"
              />
            </Reveal>
            <Reveal delay={0.05}>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl">
                Seven services, one point of contact.
              </h2>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <button
                      type="button"
                      onClick={() => onNavigate?.('services', { service: s.title })}
                      className="group flex w-full items-center gap-4 py-4 text-left"
                    >
                      <s.icon size={18} className="shrink-0 text-gold-dark" />
                      <span className="flex-1">
                        <span className="block font-semibold text-navy">{s.title}</span>
                        <span className="block text-sm text-muted">{s.short}</span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="shrink-0 text-navy/40 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-navy"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Approach */}
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
            <Reveal className="max-w-2xl">
              <Eyebrow tone="dark">Our approach to travel</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">
                How we plan a journey with you.
              </h2>
            </Reveal>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {APPROACH.map((a, i) => (
                <li key={a.title}>
                  <Reveal delay={i * 0.05} className="border-t border-gold/40 pt-6">
                    <span className="font-serif text-5xl text-gold">{i + 1}</span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{a.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <div className="mt-14">
              <Button onClick={() => onNavigate?.('contact')}>
                Start a conversation <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </section>

        <CtaBand onNavigate={onNavigate} />
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  showPlaceholders: true,
}

export const argTypes = {
  showPlaceholders: { control: 'boolean' },
}

const APPROACH = [
  {
    title: 'We listen first',
    body: 'We start with where you want to go, why, when and how you like to travel — before suggesting anything.',
  },
  {
    title: 'We plan the details',
    body: 'Flights, stays, documents and timings are brought together into one plan you can review and adjust.',
  },
  {
    title: 'We stay with you',
    body: 'Questions before departure or changes along the way go to the same team that planned your trip.',
  },
]
