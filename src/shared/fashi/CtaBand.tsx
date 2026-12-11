import React from 'react'
import { ArrowRight } from 'lucide-react'
import { IMAGES, type Navigate } from './data'
import { Button, Reveal } from './ui'

export function CtaBand({ onNavigate }: { onNavigate?: Navigate }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <img
        src={IMAGES.cta}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-navy-deep/55" />
      <Reveal className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 md:py-32">
        <h2 className="font-serif text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl">
          Your Next Adventure Is Closer Than You Think.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/80 sm:text-lg">
          Tell us where you want to go. Let's help you start planning.
        </p>
        <div className="mt-9 flex justify-center">
          <Button onClick={() => onNavigate?.('contact')}>
            Start Planning Your Trip <ArrowRight size={16} />
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
