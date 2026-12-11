import React from 'react'
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Wordmark } from './Wordmark'
import { CONTACT, NAV, SERVICES, WHATSAPP_URL, type Navigate } from './data'

export function SiteFooter({ onNavigate }: { onNavigate?: Navigate }) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="max-w-sm">
          <Wordmark onClick={() => onNavigate?.('home')} />
          <p className="mt-5 text-sm leading-relaxed">
            Fashi Travels brings together flights, visas, holidays and international travel planning, with personal
            assistance from first enquiry to departure.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { Icon: Instagram, label: 'Instagram (link to be added)' },
              { Icon: Facebook, label: 'Facebook (link to be added)' },
              { Icon: Linkedin, label: 'LinkedIn (link to be added)' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors duration-150 hover:border-gold hover:text-gold"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Explore">
          {NAV.map((n) => (
            <FooterLink key={n.key} onClick={() => onNavigate?.(n.key)}>
              {n.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Services">
          {SERVICES.map((s) => (
            <FooterLink key={s.slug} onClick={() => onNavigate?.('services', { service: s.title })}>
              {s.title}
            </FooterLink>
          ))}
        </FooterCol>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Get in touch</h3>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={15} className="mt-0.5 shrink-0 text-gold" /> {CONTACT.phone}
            </li>
            <li className="flex items-start gap-3">
              <Mail size={15} className="mt-0.5 shrink-0 text-gold" /> {CONTACT.email}
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold" /> {CONTACT.address}
            </li>
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-sm font-semibold text-gold transition-colors duration-150 hover:bg-gold hover:text-navy-deep"
          >
            <MessageCircle size={15} /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Fashi Travels. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-sm">{children}</ul>
    </div>
  )
}

function FooterLink({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="text-left transition-colors duration-150 hover:text-white">
        {children}
      </button>
    </li>
  )
}
