import React, { useEffect, useState } from 'react'
import { AlertCircle, Clock, Facebook, Info, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { SiteHeader } from '../shared/fashi/SiteHeader'
import { SiteFooter } from '../shared/fashi/SiteFooter'
import { Button, Eyebrow, Reveal } from '../shared/fashi/ui'
import { CONTACT, SERVICES, WHATSAPP_URL, type Navigate } from '../shared/fashi/data'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Contact(props: Props) {
  const { state, service, destination, message, onNavigate } = { ...args, ...props }

  const [form, setForm] = useState<FormState>(() => ({ ...EMPTY, service, destination, message }))
  const [errors, setErrors] = useState<Errors>(() => (state === 'errors' ? validate(EMPTY) : {}))
  const [submitted, setSubmitted] = useState(state === 'demo-submitted')

  useEffect(() => {
    setForm((f) => ({ ...f, service, destination, message }))
  }, [service, destination, message])

  useEffect(() => {
    setErrors(state === 'errors' ? validate(EMPTY) : {})
    setSubmitted(state === 'demo-submitted')
  }, [state])

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setSubmitted(true)
  }

  const waText = encodeURIComponent(
    `Hello Fashi Travels, my name is ${form.name || '[name]'}. I'm interested in ${form.service || 'planning a trip'}${
      form.destination ? ` to ${form.destination}` : ''
    }${form.date ? ` around ${form.date}` : ''}. ${form.message}`,
  )
  const waLink = WHATSAPP_URL.split('?')[0] + '?text=' + waText

  return (
    <div className="bg-ivory font-sans text-ink">
      <SiteHeader current="contact" onNavigate={onNavigate} />
      <main>
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Left: intro + direct channels */}
            <Reveal>
              <Eyebrow>Contact us</Eyebrow>
              <h1 className="mt-4 font-serif text-5xl font-semibold leading-none text-navy sm:text-6xl">
                Let's Plan Your Journey.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                Tell us a little about your trip and the services you need. Prefer to chat? Message us on WhatsApp.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex items-center gap-4 rounded-2xl bg-navy p-5 text-white transition-colors duration-150 hover:bg-navy-deep"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep">
                  <MessageCircle size={20} />
                </span>
                <span>
                  <span className="block font-semibold">Enquire on WhatsApp</span>
                  <span className="block text-sm text-white/70">The quickest way to reach our team</span>
                </span>
              </a>

              <ul className="mt-10 divide-y divide-line border-y border-line text-[15px]">
                {[
                  { Icon: Phone, label: 'Phone', value: CONTACT.phone },
                  { Icon: Mail, label: 'Email', value: CONTACT.email },
                  { Icon: MapPin, label: 'Office', value: CONTACT.address },
                  { Icon: Clock, label: 'Hours', value: CONTACT.hours },
                ].map(({ Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-4 py-4">
                    <Icon size={17} className="shrink-0 text-gold-dark" />
                    <span className="w-16 shrink-0 text-sm text-muted">{label}</span>
                    <span className="text-ink/70">{value}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm text-muted">Follow us</span>
                {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label="Social profile (link to be added)"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy transition-colors duration-150 hover:border-navy"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
              <p className="mt-6 text-xs text-muted">
                Contact details in brackets are placeholders until Fashi Travels supplies verified business details.
              </p>
            </Reveal>

            {/* Right: enquiry form */}
            <Reveal delay={0.05}>
              <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(23,59,86,0.35)] sm:p-10">
                {submitted ? (
                  <div role="status" className="py-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-gold-dark">
                      <Info size={22} />
                    </span>
                    <h2 className="mt-6 font-serif text-3xl font-semibold text-navy">Demonstration only</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      This form is not yet connected, so your enquiry has <strong className="text-ink">not</strong> been
                      sent. In the live website it will go straight to the Fashi Travels team. For now, you can send the
                      same details on WhatsApp.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button variant="navy" href={waLink}>
                        <MessageCircle size={16} /> Send on WhatsApp
                      </Button>
                      <Button variant="outline-dark" onClick={() => setSubmitted(false)}>
                        Back to the form
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-serif text-3xl font-semibold text-navy">Travel enquiry</h2>
                      <span className="shrink-0 rounded-full bg-ivory px-3 py-1 text-[11px] font-semibold text-muted">
                        Prototype form
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>

                    {Object.values(errors).some(Boolean) && (
                      <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl bg-[#fbeeee] px-4 py-3 text-sm text-[#8a2a2a]">
                        <AlertCircle size={17} className="mt-0.5 shrink-0" />
                        Please check the highlighted fields and try again.
                      </div>
                    )}

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field id="name" label="Full name *" error={errors.name}>
                        <input id="f-name" value={form.name} onChange={set('name')} autoComplete="name" className={input(errors.name)} />
                      </Field>
                      <Field id="email" label="Email address *" error={errors.email}>
                        <input id="f-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" className={input(errors.email)} />
                      </Field>
                      <Field id="phone" label="Phone number *" error={errors.phone}>
                        <input id="f-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" className={input(errors.phone)} />
                      </Field>
                      <Field id="service" label="Service of interest *" error={errors.service}>
                        <select id="f-service" value={form.service} onChange={set('service')} className={input(errors.service)}>
                          <option value="">Select a service</option>
                          {SERVICES.map((s) => (
                            <option key={s.slug}>{s.title}</option>
                          ))}
                          <option>Something else</option>
                        </select>
                      </Field>
                      <Field id="destination" label="Destination" error={errors.destination}>
                        <input id="f-destination" value={form.destination} onChange={set('destination')} placeholder="e.g. Dubai, UAE" className={input()} />
                      </Field>
                      <Field id="date" label="Preferred travel date" error={errors.date}>
                        <input id="f-date" type="date" value={form.date} onChange={set('date')} className={input(errors.date)} />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field id="message" label="Message *" error={errors.message}>
                          <textarea
                            id="f-message"
                            rows={5}
                            value={form.message}
                            onChange={set('message')}
                            placeholder="Who's travelling, how long for, and anything else we should know."
                            className={`${input(errors.message)} resize-y`}
                          />
                        </Field>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted sm:max-w-65">
                        Demonstration form: submissions are not sent until it is connected.
                      </p>
                      <Button type="submit" variant="gold">
                        Send Enquiry <Send size={15} />
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'default',
  service: '',
  destination: '',
  message: '',
}

export const argTypes = {
  state: { control: 'select', options: ['default', 'errors', 'demo-submitted'] },
  service: {
    control: 'select',
    options: ['', 'Flight Bookings', 'Visa Assistance', 'Holiday Packages', 'Study Abroad', 'Relocation Assistance', 'Hotel Reservations', 'Hajj and Umrah'],
  },
  destination: { control: 'text' },
  message: { control: 'text' },
}

type FormState = { name: string; email: string; phone: string; service: string; destination: string; date: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = { name: '', email: '', phone: '', service: '', destination: '', date: '', message: '' }

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email address.'
  if (f.phone.replace(/[^\d]/g, '').length < 7) e.phone = 'Please enter a phone number we can reach you on.'
  if (!f.service) e.service = 'Please choose a service.'
  if (f.date && new Date(f.date) < new Date(new Date().toDateString())) e.date = 'Travel date cannot be in the past.'
  if (f.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  return e
}

function input(error?: string) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors duration-150 placeholder:text-muted/70 focus:border-navy ${
    error ? 'border-[#c0504d]' : 'border-line'
  }`
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`f-${id}-error`} className="mt-1.5 text-xs text-[#a33b3b]">
          {error}
        </p>
      )}
    </div>
  )
}
