import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react'
import { Wordmark } from './Wordmark'
import { NAV, SERVICES, WHATSAPP_URL, type Navigate, type PageKey } from './data'

const EASE = [0.23, 1, 0.32, 1] as const

export function SiteHeader({
  current,
  onNavigate,
  overlay = false,
}: {
  current: PageKey
  onNavigate?: Navigate
  /** Sits transparent over a hero image until the page scrolls. */
  overlay?: boolean
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (key: PageKey, prefill?: Parameters<Navigate>[1]) => {
    setMenuOpen(false)
    setServicesOpen(false)
    onNavigate?.(key, prefill)
  }

  const solid = !overlay || scrolled || menuOpen
  const text = solid ? 'text-white/80 hover:text-white' : 'text-white/85 hover:text-white'

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-200 ease-out ${
        overlay ? '-mb-19' : ''
      } ${solid ? 'bg-navy shadow-[0_1px_0_rgba(255,255,255,0.06)]' : 'bg-transparent'}`}
    >
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Wordmark onClick={() => go('home')} />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.filter((n) => n.key !== 'contact').map((item) =>
            item.key === 'services' ? (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => {
                  window.clearTimeout(closeTimer.current)
                  setServicesOpen(true)
                }}
                onMouseLeave={() => {
                  closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120)
                }}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => go('services')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault()
                      setServicesOpen(true)
                    }
                    if (e.key === 'Escape') setServicesOpen(false)
                  }}
                  className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
                    current === 'services' ? 'text-gold' : text
                  }`}
                >
                  Services
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="absolute left-1/2 top-full w-75 -translate-x-1/2 pt-4"
                    >
                      <ul className="rounded-xl bg-white p-2 shadow-[0_18px_40px_-16px_rgba(15,42,63,0.35)] ring-1 ring-black/5">
                        {SERVICES.map((s) => (
                          <li key={s.slug}>
                            <button
                              type="button"
                              onClick={() => go('services', { service: s.title })}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-ink transition-colors duration-150 hover:bg-ivory"
                            >
                              <s.icon size={16} className="shrink-0 text-gold-dark" />
                              {s.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                key={item.key}
                type="button"
                onClick={() => go(item.key)}
                aria-current={current === item.key ? 'page' : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
                  current === item.key ? 'text-gold' : text
                }`}
              >
                {item.label}
              </button>
            ),
          )}
          <button
            type="button"
            onClick={() => go('contact')}
            aria-current={current === 'contact' ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
              current === 'contact' ? 'text-gold' : text
            }`}
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Enquire on WhatsApp"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-150 hover:border-gold hover:text-gold sm:flex"
          >
            <MessageCircle size={17} />
          </a>
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-[background-color,transform] duration-150 ease-out hover:bg-[#dcbb86] active:scale-[0.98] sm:inline-flex"
          >
            Plan Your Trip
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
          >
            <ul className="flex flex-col px-5 py-4 sm:px-8">
              {NAV.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => go(item.key)}
                    aria-current={current === item.key ? 'page' : undefined}
                    className={`w-full border-b border-white/10 py-3.5 text-left font-serif text-2xl ${
                      current === item.key ? 'text-gold' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 px-5 pb-6 sm:flex-row sm:px-8">
              <button
                type="button"
                onClick={() => go('contact')}
                className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy-deep"
              >
                Plan Your Trip
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle size={16} /> Enquire on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
