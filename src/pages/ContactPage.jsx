import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { contactSection, contact, footer, hero, ui } from '../data/content'
import { sanitizeText, sanitizeEmail, sanitizePhone } from '../lib/security'

const EMPTY_ENQUIRY = {
  name: '',
  phone: '',
  email: '',
  company: '',
  interest: '',
  message: '',
}

const EMPTY_VISIT = {
  name: '',
  phone: '',
  date: '',
  time: '',
  purpose: '',
}

/**
 * Page 7 — Contact Us (/contact).
 */
export default function ContactPage() {
  const [enquiry, setEnquiry] = useState(EMPTY_ENQUIRY)
  const [visit, setVisit] = useState(EMPTY_VISIT)
  const [enquiryErrors, setEnquiryErrors] = useState({})
  const [visitErrors, setVisitErrors] = useState({})
  const [enquirySubmitted, setEnquirySubmitted] = useState(false)
  const [visitSubmitted, setVisitSubmitted] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const lastSubmitTime = useRef(0)

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.contact-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const setEnquiryField = (key) => (e) => {
    let value = e.target.value
    if (key === 'email') value = value.toLowerCase().slice(0, 120)
    else if (key === 'phone') value = sanitizePhone(value)
    else if (key === 'message') value = sanitizeText(value, 500)
    else value = sanitizeText(value, 100)

    setEnquiry((prev) => ({ ...prev, [key]: value }))
    setEnquiryErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const setVisitField = (key) => (e) => {
    let value = e.target.value
    if (key === 'phone') value = sanitizePhone(value)
    else if (key === 'name' || key === 'purpose') value = sanitizeText(value, 120)

    setVisit((prev) => ({ ...prev, [key]: value }))
    setVisitErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const submitEnquiry = (e) => {
    e.preventDefault()
    if (honeypot) {
      setEnquirySubmitted(true)
      return
    }
    const now = Date.now()
    if (now - lastSubmitTime.current < 4000) return

    const next = {}
    if (!sanitizeText(enquiry.name, 100)) next.name = ui.errors.name
    if (!sanitizeEmail(enquiry.email)) {
      next.email = !enquiry.email.trim() ? ui.errors.email : ui.errors.emailInvalid
    }
    if (!enquiry.interest) next.interest = ui.errors.interest

    setEnquiryErrors(next)
    if (Object.keys(next).length > 0) return

    lastSubmitTime.current = now
    setEnquirySubmitted(true)
  }

  const submitVisit = (e) => {
    e.preventDefault()
    if (honeypot) {
      setVisitSubmitted(true)
      return
    }
    const now = Date.now()
    if (now - lastSubmitTime.current < 4000) return

    const next = {}
    if (!sanitizeText(visit.name, 100)) next.name = ui.errors.name
    if (!sanitizePhone(visit.phone)) next.phone = 'Please enter your phone number.'
    if (!visit.date) next.date = 'Please select a preferred date.'

    setVisitErrors(next)
    if (Object.keys(next).length > 0) return

    lastSubmitTime.current = now
    setVisitSubmitted(true)
  }

  return (
    <div ref={root} className="bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/assets/tower-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-top opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/85 to-black" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="contact-reveal label-tag text-white/55">{contactSection.eyebrow}</p>
            <h1 className="contact-reveal text-hero mt-5 text-white">{contactSection.title}</h1>
            <p className="contact-reveal pretty mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {contactSection.intro}
            </p>
          </div>
        </div>
      </section>

      {/* FIND US & REACH US + MAP */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-10 lg:col-span-5">
              <div>
                <p className="label-tag text-white/45">{contactSection.findUsLabel}</p>
                <p className="mt-3 text-lg leading-relaxed text-white/85">{contact.fullAddress}</p>
              </div>

              <div>
                <p className="label-tag text-white/45">{contactSection.reachUsLabel}</p>
                <ul className="mt-3 space-y-2 text-base text-white/75">
                  <li>
                    <span className="text-white/45">Phone: </span>
                    <a href={contact.phoneHref} className="transition-colors hover:text-white">
                      {contact.phone}
                    </a>
                  </li>
                  <li>
                    <span className="text-white/45">Email: </span>
                    <a href={contact.emailHref} className="transition-colors hover:text-white">
                      {contact.email}
                    </a>
                  </li>
                  <li>
                    <span className="text-white/45">Hours: </span>
                    <span>{contact.hours}</span>
                  </li>
                </ul>
              </div>

              <div>
                <p className="label-tag text-white/45">{contactSection.followLabel}</p>
                <div className="mt-3 flex flex-wrap gap-6 text-base text-white/75">
                  {contact.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                  <span className="label-tag text-white/50">Location: MAP</span>
                  <span className="text-xs text-white/40">Calicut, Kerala</span>
                </div>
                <div className="relative aspect-[16/9] w-full bg-neutral-950">
                  <iframe
                    title="RAC Tower — Calicut, Kerala"
                    src="https://www.google.com/maps?q=Calicut,Kerala,India&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 opacity-85 grayscale invert contrast-90"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM & BOOK A VISIT */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            {/* ENQUIRY FORM */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.02] p-8 sm:p-10">
              <p className="label-tag text-white/45">{contactSection.enquiryTab}</p>
              <h2 className="text-xxl mt-3 text-white">{contactSection.enquiryTab}</h2>

              {enquirySubmitted ? (
                <div className="mt-10 flex min-h-56 flex-col items-center justify-center text-center">
                  <p className="text-xl-display text-white">{ui.success}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiry(EMPTY_ENQUIRY)
                      setEnquirySubmitted(false)
                    }}
                    className="label-tag mt-7 border-b border-white/30 pb-1 text-white/60 transition-colors hover:text-white"
                  >
                    {ui.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={submitEnquiry} noValidate className="mt-8">
                  <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                    <label htmlFor="cp-hp-website">Leave this field empty</label>
                    <input
                      id="cp-hp-website"
                      type="text"
                      tabIndex="-1"
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      id="cp-name"
                      label={contactSection.enquiry.fields.name}
                      value={enquiry.name}
                      onChange={setEnquiryField('name')}
                      error={enquiryErrors.name}
                      autoComplete="name"
                      required
                    />
                    <Field
                      id="cp-phone"
                      label={contactSection.enquiry.fields.phone}
                      type="tel"
                      value={enquiry.phone}
                      onChange={setEnquiryField('phone')}
                      autoComplete="tel"
                    />
                    <Field
                      id="cp-email"
                      label={contactSection.enquiry.fields.email}
                      type="email"
                      value={enquiry.email}
                      onChange={setEnquiryField('email')}
                      error={enquiryErrors.email}
                      autoComplete="email"
                      required
                    />
                    <Field
                      id="cp-company"
                      label={contactSection.enquiry.fields.company}
                      value={enquiry.company}
                      onChange={setEnquiryField('company')}
                      autoComplete="organization"
                    />
                  </div>

                  <fieldset className="mt-8 border-t border-white/10 pt-8">
                    <legend className="label-tag text-white/50">
                      {contactSection.enquiry.fields.interest}
                    </legend>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {contactSection.enquiry.interests.map((option) => {
                        const checked = enquiry.interest === option
                        return (
                          <label
                            key={option}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${
                              checked
                                ? 'border-white bg-white text-black'
                                : 'border-white/20 text-white/65 hover:border-white/45'
                            }`}
                          >
                            <input
                              type="radio"
                              name="cp-interest"
                              value={option}
                              checked={checked}
                              onChange={setEnquiryField('interest')}
                              className="sr-only"
                            />
                            {option}
                          </label>
                        )
                      })}
                    </div>
                    {enquiryErrors.interest && (
                      <p className="mt-2 text-xs font-medium text-white">
                        {enquiryErrors.interest}
                      </p>
                    )}
                  </fieldset>

                  <div className="mt-6">
                    <label htmlFor="cp-message" className="label-tag block text-white/50">
                      {contactSection.enquiry.fields.message}
                    </label>
                    <textarea
                      id="cp-message"
                      rows={3}
                      value={enquiry.message}
                      onChange={setEnquiryField('message')}
                      className="mt-2.5 w-full resize-none border-b border-white/20 bg-transparent text-[15px] text-white outline-none transition-colors focus:border-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
                  >
                    {contactSection.enquiry.cta}
                    <ArrowIcon />
                  </button>
                </form>
              )}
            </div>

            {/* BOOK A VISIT */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.02] p-8 sm:p-10">
              <p className="label-tag text-white/45">{contactSection.visitTab}</p>
              <h2 className="text-xxl mt-3 text-white">{contactSection.visitTab}</h2>
              <p className="pretty mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                {contactSection.visit.intro}
              </p>

              {visitSubmitted ? (
                <div className="mt-10 flex min-h-56 flex-col items-center justify-center text-center">
                  <p className="text-xl-display text-white">{ui.success}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setVisit(EMPTY_VISIT)
                      setVisitSubmitted(false)
                    }}
                    className="label-tag mt-7 border-b border-white/30 pb-1 text-white/60 transition-colors hover:text-white"
                  >
                    {ui.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={submitVisit} noValidate className="mt-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      id="cp-bv-name"
                      label={contactSection.visit.fields.name}
                      value={visit.name}
                      onChange={setVisitField('name')}
                      error={visitErrors.name}
                      autoComplete="name"
                      required
                    />
                    <Field
                      id="cp-bv-phone"
                      label={contactSection.visit.fields.phone}
                      type="tel"
                      value={visit.phone}
                      onChange={setVisitField('phone')}
                      error={visitErrors.phone}
                      autoComplete="tel"
                      required
                    />
                    <Field
                      id="cp-bv-date"
                      label={contactSection.visit.fields.date}
                      type="date"
                      value={visit.date}
                      onChange={setVisitField('date')}
                      error={visitErrors.date}
                      required
                    />
                    <Field
                      id="cp-bv-time"
                      label={contactSection.visit.fields.time}
                      type="time"
                      value={visit.time}
                      onChange={setVisitField('time')}
                    />
                    <Field
                      id="cp-bv-purpose"
                      label={contactSection.visit.fields.purpose}
                      value={visit.purpose}
                      onChange={setVisitField('purpose')}
                      className="sm:col-span-2"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
                  >
                    {contactSection.visit.cta}
                    <ArrowIcon />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 pt-16 pb-10 sm:px-10 sm:pt-20 lg:px-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div>
            <img src="/assets/rac-logo-white.svg" alt="RAC" className="h-6 w-auto" />
            <p className="mt-4 text-xs tracking-widest text-white/35 lowercase">{footer.tagline}</p>
          </div>

          <address className="text-sm text-white/50 not-italic">
            <p className="label-tag text-white/35">{contact.note}</p>
            <p className="mt-4 max-w-xs">{contact.fullAddress}</p>
            <p className="mt-3">
              <a href={contact.phoneHref} className="transition-colors hover:text-white">
                {contact.phone}
              </a>
            </p>
            <p className="mt-1">
              <a href={contact.emailHref} className="transition-colors hover:text-white">
                {contact.email}
              </a>
            </p>
          </address>

          <div>
            <ul className="space-y-3 text-sm text-white/60">
              {contact.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-4">
          <p className="text-xs text-white/35">{hero.heroLine}</p>
        </div>
      </footer>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform duration-400 group-hover:translate-x-1"
    >
      <path
        d="M1 8h13m0 0-4.5-4.5M14 8l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Field({ id, label, error, className = '', ...rest }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label-tag block text-white/50">
        {label}
      </label>

      <input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2.5 w-full border-b bg-transparent pb-1.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/25 ${
          error ? 'border-white' : 'border-white/20 focus:border-white'
        }`}
        {...rest}
      />

      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs font-medium text-white">
          {error}
        </p>
      )}
    </div>
  )
}
