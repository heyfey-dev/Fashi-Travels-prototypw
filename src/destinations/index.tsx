import React from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { PageHero } from '../shared/fashi/PageHero'
import { CtaBand } from '../shared/fashi/CtaBand'
import { Reveal } from '../shared/fashi/ui'
import { DESTINATIONS, IMAGES, WHATSAPP_URL, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Destinations(props: Props) {
  const { region, onNavigate } = { ...args, ...props }
  const [active, setActive] = React.useState(region)
  React.useEffect(() => setActive(region), [region])

  const list = active === 'All' ? DESTINATIONS : DESTINATIONS.filter((d) => d.region === active)

  return (
    <div className="bg-white font-sans text-ink">
      <SiteHeader current="destinations" onNavigate={onNavigate} overlay />
      <main>
        <PageHero
          eyebrow="Destinations"
          title="Where Would You Like to Go?"
          description="A few of the places travellers ask us about. Tell us where you're dreaming of — listed here or not — and we'll help you plan it."
          image={IMAGES.istanbul}
          imageAlt="Istanbul's Blue Mosque and the Bosphorus at sunset"
        />

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
            <div role="tablist" aria-label="Filter by region" className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  role="tab"
                  type="button"
                  aria-selected={active === r}
                  onClick={() => setActive(r)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    active === r ? 'bg-navy text-white' : 'bg-ivory text-ink/80 hover:bg-line'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted">Illustrative destinations — not confirmed packages or availability.</p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d, i) => (
              <Reveal key={d.city} delay={Math.min(i * 0.04, 0.2)} className="h-full">
                <article className="group flex h-full flex-col">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={d.image}
                      alt={d.alt}
                      className="aspect-4/5 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">{d.country}</p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-navy">{d.city}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{d.intro}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-5 pt-5">
                    <button
                      type="button"
                      onClick={() => onNavigate?.('contact', { destination: `${d.city}, ${d.country}` })}
                      className="flex items-center gap-1.5 text-sm font-semibold text-navy"
                    >
                      Enquire about {d.city}
                      <ArrowRight size={15} />
                    </button>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-navy"
                    >
                      <MessageCircle size={14} /> WhatsApp
                    </a>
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
  region: 'All',
}

export const argTypes = {
  region: { control: 'select', options: ['All', 'Middle East', 'Europe', 'Asia & Islands', 'Americas'] },
}

const REGIONS = ['All', 'Middle East', 'Europe', 'Asia & Islands', 'Americas']
