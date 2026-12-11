import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

/** Fades a section up once as it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

type BtnProps = {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'gold' | 'navy' | 'outline-light' | 'outline-dark'
  type?: 'button' | 'submit'
  className?: string
  href?: string
}

const VARIANTS: Record<NonNullable<BtnProps['variant']>, string> = {
  gold: 'bg-gold text-navy-deep hover:bg-[#dcbb86]',
  navy: 'bg-navy text-white hover:bg-navy-deep',
  'outline-light': 'border border-white/50 text-white hover:border-white hover:bg-white/10',
  'outline-dark': 'border border-navy/30 text-navy hover:border-navy hover:bg-navy/5',
}

export function Button({ children, onClick, variant = 'gold', type = 'button', className = '', href }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] ${VARIANTS[variant]} ${className}`
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}

export function Eyebrow({ children, tone = 'gold' }: { children: React.ReactNode; tone?: 'gold' | 'dark' }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.24em] ${tone === 'gold' ? 'text-gold-dark' : 'text-gold'}`}
    >
      {children}
    </p>
  )
}

/** Dashed marker for content the business owner still has to supply. */
export function Placeholder({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <span
      className={`inline-block rounded border border-dashed px-2 py-0.5 text-[13px] ${
        tone === 'light' ? 'border-gold-dark/60 bg-ivory text-ink/70' : 'border-gold/60 text-white/80'
      }`}
    >
      {children}
    </span>
  )
}
