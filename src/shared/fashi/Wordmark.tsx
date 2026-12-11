import React from 'react'

/** Temporary text wordmark — not an approved logo. */
export function Wordmark({ tone = 'light', onClick }: { tone?: 'light' | 'dark'; onClick?: () => void }) {
  const main = tone === 'light' ? 'text-white' : 'text-navy'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Fashi Travels — home"
      className="flex shrink-0 items-baseline gap-2 whitespace-nowrap"
    >
      <span className={`font-serif text-[26px] font-semibold leading-none tracking-[0.04em] ${main}`}>FASHI</span>
      <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.34em] text-gold">Travels</span>
    </button>
  )
}
