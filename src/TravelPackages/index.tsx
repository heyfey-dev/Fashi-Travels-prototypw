import React from 'react'
import { ArrowRight, CalendarDays, Info, Tag } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { PageHero } from '../shared/fashi/PageHero'
import { CtaBand } from '../shared/fashi/CtaBand'
import { Reveal } from '../shared/fashi/ui'
import { IMAGES, PACKAGES, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Packages(props: Props) {
  const { durationLabel, priceLabel, onNavigate } = { ...args, ...props }

  return (
    <div className="bg-white font-sans text-ink">
      <SiteHeader current="packages" onNavigate={onNavigate} overlay />
      <main>
        <PageHero
          eyebrow="Travel packages"
          title="Find Your Next Escape."
          description="Sample holiday ideas to start the conversation. Request details on any package and we'll shape it around your dates and travel style."
          image={IMAGES.maldives}
          imageAlt="Overwater villas and a wooden walkway over a turquoise Maldives lagoon"
        />

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <div className="flex items-start gap-3 rounded-xl bg-ivory px-5 py-4 text-sm text-ink/80">
            <Info size={18} className="mt-0.5 shrink-0 text-gold-dark" />
            <p>
              Durations, prices and inclusions shown as placeholders will be confirmed by Fashi Travels before
              publication. Packages are illustrative and subject to availability.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.title} delay={Math.min(i * 0.04, 0.2)} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 ease-out hover:shadow-[0_24px_48px_-28px_rgba(23,59,86,0.4)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="aspect-4/3 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy">
                      {p.destination}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-serif text-2xl font-semibold leading-tight text-navy">{p.title}</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
                    <div className="mt-auto pt-5">
                    <dl className="grid grid-cols-2 gap-3 border-t border-line pt-5 text-sm">
                      <div>
                        <dt className="flex items-center gap-1.5 text-xs text-muted">
                          <CalendarDays size={13} /> Duration
                        </dt>
                        <dd className="mt-1 font-medium text-ink/70">{durationLabel}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1.5 text-xs text-muted">
                          <Tag size={13} /> Price
                        </dt>
                        <dd className="mt-1 font-medium text-ink/70">{priceLabel}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate?.('contact', {
                          service: 'Holiday Packages',
                          destination: p.destination,
                          message: `I'd like details about the ${p.title} package.`,
                        })
                      }
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-navy-deep active:scale-[0.98]"
                    >
                      Request Package Details <ArrowRight size={15} />
                    </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <CtaBand onNavigate={onNavigate} />
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  durationLabel: 'To be confirmed',
  priceLabel: 'On request',
}

export const argTypes = {
  durationLabel: { control: 'text' },
  priceLabel: { control: 'text' },
}
