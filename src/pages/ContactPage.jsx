import { useRef, useState } from 'react'
import { contactSection, contact, ui } from '../data/content'
import { sanitizeText, sanitizeEmail, sanitizePhone } from '../lib/security'
import InnerLayout from '../components/InnerLayout'
import InnerHero from '../components/InnerHero'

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
 * Features:
 * - Dark form with floating labels & focus glow
 * - Animated submit button
 * - Dark-styled embedded Google Map
 * - Switchable Enquiry Form & Book a Visit concierge desk
 */
export default function ContactPage({ onNavigateHash, onNavigatePage }) {
  const [activeDeskTab, setActiveDeskTab] = useState('enquiry')
  const [enquiry, setEnquiry] = useState(EMPTY_ENQUIRY)
  const [visit, setVisit] = useState(EMPTY_VISIT)
  const [enquiryErrors, setEnquiryErrors] = useState({})
  const [visitErrors, setVisitErrors] = useState({})
  const [enquirySubmitted, setEnquirySubmitted] = useState(false)
  const [visitSubmitted, setVisitSubmitted] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const lastSubmitTime = useRef(0)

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
    <InnerLayout
      ctaTitle="Ready to Visit RAC Tower?"
      ctaBody="Located in Calicut, Kerala — schedule a personal walkthrough with our team."
      ctaPrimaryLabel="Explore Floors"
      ctaSecondaryLabel="View Facilities"
      onNavigateHash={onNavigateHash}
      onNavigatePage={(p) => onNavigatePage?.(p === '/contact' ? '/floors' : '/facilities')}
    >
      <InnerHero
        breadcrumb="Contact"
        eyebrow={contactSection.eyebrow}
        title={contactSection.title}
        subtitle={contactSection.intro}
        bgImage="/assets/tower-bg.jpg"
        onHomeClick={() => onNavigatePage?.('/')}
      />

      {/* Unified Concierge Desk */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* LEFT: Dark Map + Rule-Divided Directory (no card boxes) */}
            <div className="space-y-8 lg:col-span-5">
              <div className="overflow-hidden border border-white/15 bg-black">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                  <span className="label-tag text-white/50">Location: MAP</span>
                  <span className="text-xs text-[#a1a1aa]">Calicut, Kerala</span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-neutral-950">
                  <iframe
                    title="RAC Tower — Calicut, Kerala"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=75.7300%2C11.2100%2C75.8300%2C11.3000&layer=mapnik&marker=11.2588%2C75.7804"
                    loading="lazy"
                    className="h-full w-full border-0 opacity-85 grayscale invert contrast-90"
                  />
                </div>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                <div className="py-5">
                  <p className="label-tag text-white/45">{contactSection.findUsLabel}</p>
                  <p className="mt-2 text-base text-white/90">{contact.fullAddress}</p>
                </div>

                <div className="py-5">
                  <p className="label-tag text-white/45">{contactSection.reachUsLabel}</p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#a1a1aa]">
                    <li>
                      <span className="text-white/50">Phone: </span>
                      <a href={contact.phoneHref} className="text-white transition-colors hover:opacity-80">
                        {contact.phone}
                      </a>
                    </li>
                    <li>
                      <span className="text-white/50">Email: </span>
                      <a href={contact.emailHref} className="text-white transition-colors hover:opacity-80">
                        {contact.email}
                      </a>
                    </li>
                    <li>
                      <span className="text-white/50">Hours: </span>
                      <span>{contact.hours}</span>
                    </li>
                  </ul>
                </div>

                <div className="py-5">
                  <p className="label-tag text-white/45">{contactSection.followLabel}</p>
                  <div className="mt-3 flex flex-wrap gap-6 text-sm text-white/80">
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
            </div>

            {/* RIGHT: Floating-Label Enquiry & Book a Visit Forms */}
            <div className="lg:col-span-7">
              <div className="ip-glass-card p-8 sm:p-10">
                <div className="mb-8 flex flex-wrap gap-2 border-b border-white/10 pb-6">
                  <button
                    type="button"
                    onClick={() => setActiveDeskTab('enquiry')}
                    className={`rounded-full px-6 py-2.5 text-xs font-medium tracking-wide transition-colors ${
                      activeDeskTab === 'enquiry'
                        ? 'bg-white text-black'
                        : 'border border-white/20 text-white/65 hover:text-white'
                    }`}
                  >
                    {contactSection.enquiryTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDeskTab('visit')}
                    className={`rounded-full px-6 py-2.5 text-xs font-medium tracking-wide transition-colors ${
                      activeDeskTab === 'visit'
                        ? 'bg-white text-black'
                        : 'border border-white/20 text-white/65 hover:text-white'
                    }`}
                  >
                    {contactSection.visitTab}
                  </button>
                </div>

                {activeDeskTab === 'enquiry' ? (
                  enquirySubmitted ? (
                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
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
                    <form onSubmit={submitEnquiry} noValidate>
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

                      <div className="grid gap-7 sm:grid-cols-2">
                        <FloatingField
                          id="cp-name"
                          label={contactSection.enquiry.fields.name}
                          value={enquiry.name}
                          onChange={setEnquiryField('name')}
                          error={enquiryErrors.name}
                          autoComplete="name"
                          required
                        />
                        <FloatingField
                          id="cp-phone"
                          label={contactSection.enquiry.fields.phone}
                          type="tel"
                          value={enquiry.phone}
                          onChange={setEnquiryField('phone')}
                          autoComplete="tel"
                        />
                        <FloatingField
                          id="cp-email"
                          label={contactSection.enquiry.fields.email}
                          type="email"
                          value={enquiry.email}
                          onChange={setEnquiryField('email')}
                          error={enquiryErrors.email}
                          autoComplete="email"
                          required
                        />
                        <FloatingField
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

                      <div className="ip-float-group mt-7">
                        <textarea
                          id="cp-message"
                          rows={3}
                          placeholder=" "
                          value={enquiry.message}
                          onChange={setEnquiryField('message')}
                          className="ip-float-input resize-none"
                        />
                        <label htmlFor="cp-message" className="ip-float-label">
                          {contactSection.enquiry.fields.message}
                        </label>
                      </div>

                      <button type="submit" className="ip-btn-primary mt-8 w-full">
                        {contactSection.enquiry.cta}
                        <ArrowIcon />
                      </button>
                    </form>
                  )
                ) : visitSubmitted ? (
                  <div className="flex min-h-64 flex-col items-center justify-center text-center">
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
                  <form onSubmit={submitVisit} noValidate>
                    <p className="pretty mb-6 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                      {contactSection.visit.intro}
                    </p>

                    <div className="grid gap-7 sm:grid-cols-2">
                      <FloatingField
                        id="cp-bv-name"
                        label={contactSection.visit.fields.name}
                        value={visit.name}
                        onChange={setVisitField('name')}
                        error={visitErrors.name}
                        autoComplete="name"
                        required
                      />
                      <FloatingField
                        id="cp-bv-phone"
                        label={contactSection.visit.fields.phone}
                        type="tel"
                        value={visit.phone}
                        onChange={setVisitField('phone')}
                        error={visitErrors.phone}
                        autoComplete="tel"
                        required
                      />
                      <FloatingField
                        id="cp-bv-date"
                        label={contactSection.visit.fields.date}
                        type="date"
                        value={visit.date}
                        onChange={setVisitField('date')}
                        error={visitErrors.date}
                        required
                      />
                      <FloatingField
                        id="cp-bv-time"
                        label={contactSection.visit.fields.time}
                        type="time"
                        value={visit.time}
                        onChange={setVisitField('time')}
                      />
                      <FloatingField
                        id="cp-bv-purpose"
                        label={contactSection.visit.fields.purpose}
                        value={visit.purpose}
                        onChange={setVisitField('purpose')}
                        className="sm:col-span-2"
                      />
                    </div>

                    <button type="submit" className="ip-btn-primary mt-8 w-full">
                      {contactSection.visit.cta}
                      <ArrowIcon />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  )
}

function FloatingField({ id, label, error, className = '', ...rest }) {
  return (
    <div className={`ip-float-group ${className}`}>
      <input
        id={id}
        placeholder=" "
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="ip-float-input"
        {...rest}
      />
      <label htmlFor={id} className="ip-float-label">
        {label}
      </label>

      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs font-medium text-white">
          {error}
        </p>
      )}
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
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
