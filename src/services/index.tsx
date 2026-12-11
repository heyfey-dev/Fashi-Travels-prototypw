import React, { useEffect } from 'react'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { PageHero } from '../shared/fashi/PageHero'
import { CtaBand } from '../shared/fashi/CtaBand'
import { Button, Reveal } from '../shared/fashi/ui'
import { IMAGES, SERVICES, WHATSAPP_URL, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate; focusService?: string }

export default function Services(props: Props) {
  const { focusService, onNavigate } = { ...args, ...props }

  useEffect(() => {
    const target = SERVICES.find((s) => s.title === focusService)
    if (target) {
      const t = window.setTimeout(() => {
        document.getElementById(`service-${target.slug}`)?.scrollIntoView({ block: 'start' })
      }, 50)
      return () => window.clearTimeout(t)
    }
  }, [focusService])

  return (
    <div className="bg-white font-sans text-ink">
      <SiteHeader current="services" onNavigate={onNavigate} overlay />
      <main>
        <PageHero
          eyebrow="Our services"
          title="Every Part of the Journey, Handled."
          description="Seven travel services under one roof — from the first flight search to settling in somewhere new. Choose a service to see how we can help."
          image={IMAGES.cta}
          imageAlt="Clouds and the horizon at dusk seen from an aircraft window"
        />

        {/* Jump list */}
        <nav
          aria-label="Services on this page"
          className="sticky top-19 z-30 border-b border-line bg-white/95 backdrop-blur"
        >
          <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
            {SERVICES.map((s) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#service-${s.slug}`}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    s.title === focusService ? 'bg-navy text-white' : 'text-ink/80 hover:bg-ivory'
                  }`}
                >
                  <s.icon size={15} className={s.title === focusService ? 'text-gold' : 'text-gold-dark'} />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {SERVICES.map((s, i) => (
            <section
              key={s.slug}
              id={`service-${s.slug}`}
              aria-labelledby={`service-${s.slug}-title`}
              className="scroll-mt-37.5 border-b border-line py-16 last:border-b-0 md:py-24"
            >
              <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
                <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <img src={s.image} alt={s.imageAlt} className="aspect-5/4 w-full rounded-2xl object-cover" />
                </Reveal>
                <Reveal delay={0.05}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
                    <s.icon size={20} />
                  </span>
                  <h2
                    id={`service-${s.slug}-title`}
                    className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-navy sm:text-5xl"
                  >
                    {s.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{s.detail}</p>
                  <ul className="mt-7 space-y-3">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[15px] text-ink">
                        <Check size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Button variant="navy" onClick={() => onNavigate?.('contact', { service: s.title })}>
                      Enquire now <ArrowRight size={16} />
                    </Button>
                    <Button variant="outline-dark" href={WHATSAPP_URL}>
                      <MessageCircle size={16} /> WhatsApp
                    </Button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}
        </div>

        <CtaBand onNavigate={onNavigate} />
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  focusService: '',
}

export const argTypes = {
  focusService: {
    control: 'select',
    options: [
      '',
      'Flight Bookings',
      'Visa Assistance',
      'Holiday Packages',
      'Study Abroad',
      'Relocation Assistance',
      'Hotel Reservations',
      'Hajj and Umrah',
    ],
  },
}
