import React from 'react'
import { Eyebrow } from './ui'

/** Inner-page hero: a photograph under a navy scrim, heading set low-left. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <img src={image} alt={imageAlt} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[rgba(15,42,63,0.62)]" />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 md:pb-24 md:pt-44">
        <div className="max-w-3xl">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-4 font-serif text-5xl font-semibold leading-none text-white sm:text-6xl md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
