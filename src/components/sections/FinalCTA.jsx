import { Fragment, useState, useRef } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { contactSection, contact, footer, hero, ui } from '../../data/content'
import { sanitizeText, sanitizeEmail, sanitizePhone } from '../../lib/security'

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
 * Find Your Place in the Tower — Contact, Enquiry Form & Book a Visit, plus Footer.
 */
export default function FinalCTA() {
  const [activeTab, setActiveTab] = useState('enquiry')
  const [enquiry, setEnquiry] = useState(EMPTY_ENQUIRY)
  const [visit, setVisit] = useState(EMPTY_VISIT)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const lastSubmitTime = useRef(0)

  const setEnquiryField = (key) => (e) => {
    let value = e.target.value
    if (key === 'email') value = value.toLowerCase().slice(0, 120)
    else if (key === 'phone') value = sanitizePhone(value)
    else if (key === 'message') value = sanitizeText(value, 500)
    else value = sanitizeText(value, 100)

    setEnquiry((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const setVisitField = (key) => (e) => {
    let value = e.target.value
    if (key === 'phone') value = sanitizePhone(value)
    else if (key === 'name' || key === 'purpose') value = sanitizeText(value, 120)

    setVisit((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const validate = () => {
    const next = {}
    if (activeTab === 'enquiry') {
      if (!sanitizeText(enquiry.name, 100)) next.name = ui.errors.name
      if (!sanitizeEmail(enquiry.email)) {
        next.email = !enquiry.email.trim() ? ui.errors.email : ui.errors.emailInvalid
      }
      if (!enquiry.interest) next.interest = ui.errors.interest
    } else {
      if (!sanitizeText(visit.name, 100)) next.name = ui.errors.name
      if (!sanitizePhone(visit.phone)) next.phone = 'Please enter your phone number.'
      if (!visit.date) next.date = 'Please select a preferred date.'
    }
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()

    if (honeypot) {
      setSubmitted(true)
      return
    }

    const now = Date.now()
    if (now - lastSubmitTime.current < 4000) return

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    lastSubmitTime.current = now
    setSubmitted(true)
  }

  const switchTab = (tab) => {
    setActiveTab(tab)
    setErrors({})
    setSubmitted(false)
  }

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.cta-bg img',
      { scale: 1.25 },
      {
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'top top',
          scrub: 0.6,
        },
      },
    )

    gsap.fromTo(
      '.cta-headline .split-mask > span',
      { yPercent: 105 },
      {
        yPercent: 0,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 75%',
          end: 'top 30%',
          scrub: 0.5,
        },
      },
    )

    gsap.fromTo(
      '.cta-fade',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-form', start: 'top 85%' },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      id="waitlist"
      ref={root}
      className="relative overflow-hidden bg-black pt-28 sm:pt-36 lg:pt-44"
    >
      <div className="cta-bg pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/tower-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/90 to-black/70" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/60" />
      </div>

      <div className="relative px-5 sm:px-10 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="grid h-full grid-cols-12">
            {Array.from({ length: 13 }).map((_, i) => (
              <div key={i} className="border-l border-white/5 last:border-r" />
            ))}
          </div>
        </div>

        <div className="relative w-full">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-start lg:gap-20">
            {/* LEFT SIDE — CONTACT INFO */}
            <div className="w-full min-w-0 lg:pr-6">
              <p className="cta-fade label-tag text-white/55">{contactSection.eyebrow}</p>

              <h2 className="cta-headline text-giant balance mt-6 text-white">
                {contactSection.title.split(' ').map((word, i, arr) => (
                  <Fragment key={i}>
                    <span className="split-mask">
                      <span className="block">{word}</span>
                    </span>
                    {i < arr.length - 1 ? ' ' : null}
                  </Fragment>
                ))}
              </h2>

              <p className="cta-fade pretty mt-8 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                {contactSection.intro}
              </p>

              <div className="cta-fade mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
                <div>
                  <p className="label-tag text-white/40">{contactSection.findUsLabel}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{contact.fullAddress}</p>
                </div>

                <div>
                  <p className="label-tag text-white/40">{contactSection.reachUsLabel}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-white/75">
                    <li>
                      <a href={contact.phoneHref} className="transition-colors hover:text-white">
                        {contact.phone}
                      </a>
                    </li>
                    <li>
                      <a href={contact.emailHref} className="transition-colors hover:text-white">
                        {contact.email}
                      </a>
                    </li>
                    <li className="text-white/50">{contact.hours}</li>
                  </ul>
                </div>

                <div className="sm:col-span-2">
                  <p className="label-tag text-white/40">{contactSection.followLabel}</p>
                  <div className="mt-3 flex flex-wrap gap-5 text-sm text-white/70">
                    {contact.social.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-white/20 pb-0.5 transition-colors hover:border-white hover:text-white"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE — ENQUIRY & BOOK A VISIT FORMS */}
            <div className="cta-form w-full min-w-0 lg:pl-6">
              <div className="rounded-2xl border border-white/12 bg-white/2 p-5 sm:p-8 lg:p-10">
                <div className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-5 sm:mb-8">
                  <button
                    type="button"
                    onClick={() => switchTab('enquiry')}
                    className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-colors ${activeTab === 'enquiry'
                      ? 'bg-white text-black'
                      : 'border border-white/20 text-white/65 hover:text-white'
                      }`}
                  >
                    {contactSection.enquiryTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('visit')}
                    className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-colors ${activeTab === 'visit'
                      ? 'bg-white text-black'
                      : 'border border-white/20 text-white/65 hover:text-white'
                      }`}
                  >
                    {contactSection.visitTab}
                  </button>
                </div>

                {submitted ? (
                  <div className="flex min-h-56 flex-col items-center justify-center text-center">
                    <p className="text-xl-display text-white">{ui.success}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setEnquiry(EMPTY_ENQUIRY)
                        setVisit(EMPTY_VISIT)
                        setSubmitted(false)
                      }}
                      className="label-tag mt-7 border-b border-white/30 pb-1 text-white/60 transition-colors hover:text-white"
                    >
                      {ui.submitAnother}
                    </button>
                  </div>
                ) : activeTab === 'enquiry' ? (
                  <form onSubmit={onSubmit} noValidate>
                    <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                      <label htmlFor="fc-hp-website">Leave this field empty</label>
                      <input
                        id="fc-hp-website"
                        type="text"
                        tabIndex="-1"
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field
                        id="fc-name"
                        label={contactSection.enquiry.fields.name}
                        value={enquiry.name}
                        onChange={setEnquiryField('name')}
                        error={errors.name}
                        autoComplete="name"
                        required
                      />
                      <Field
                        id="fc-phone"
                        label={contactSection.enquiry.fields.phone}
                        type="tel"
                        value={enquiry.phone}
                        onChange={setEnquiryField('phone')}
                        autoComplete="tel"
                      />
                      <Field
                        id="fc-email"
                        label={contactSection.enquiry.fields.email}
                        type="email"
                        value={enquiry.email}
                        onChange={setEnquiryField('email')}
                        error={errors.email}
                        autoComplete="email"
                        required
                      />
                      <Field
                        id="fc-company"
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
                              className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${checked
                                ? 'border-white bg-white text-black'
                                : 'border-white/20 text-white/65 hover:border-white/45'
                                }`}
                            >
                              <input
                                type="radio"
                                name="interest"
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
                      {errors.interest && (
                        <p className="mt-2 text-xs font-medium text-white">{errors.interest}</p>
                      )}
                    </fieldset>

                    <div className="mt-6">
                      <label htmlFor="fc-message" className="label-tag block text-white/50">
                        {contactSection.enquiry.fields.message}
                      </label>
                      <textarea
                        id="fc-message"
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
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <p className="mb-6 text-sm leading-relaxed text-white/65">
                      {contactSection.visit.intro}
                    </p>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field
                        id="bv-name"
                        label={contactSection.visit.fields.name}
                        value={visit.name}
                        onChange={setVisitField('name')}
                        error={errors.name}
                        autoComplete="name"
                        required
                      />
                      <Field
                        id="bv-phone"
                        label={contactSection.visit.fields.phone}
                        type="tel"
                        value={visit.phone}
                        onChange={setVisitField('phone')}
                        error={errors.phone}
                        autoComplete="tel"
                        required
                      />
                      <Field
                        id="bv-date"
                        label={contactSection.visit.fields.date}
                        type="date"
                        value={visit.date}
                        onChange={setVisitField('date')}
                        error={errors.date}
                        required
                      />
                      <Field
                        id="bv-time"
                        label={contactSection.visit.fields.time}
                        type="time"
                        value={visit.time}
                        onChange={setVisitField('time')}
                      />
                      <Field
                        id="bv-purpose"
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
        </div>
      </div>

      {/* =========================================================
          FOOTER
      ========================================================== */}
      <div className="relative mt-10 border-t border-white/10 px-5 pt-10 pb-0 sm:mt-12 sm:px-10 sm:pt-12 lg:mt-14 lg:px-16">
        <div className="w-full">
          <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
            <div>
              <img src="/assets/rac-logo-white.svg" alt="RAC" className="h-6 w-auto" />
              <p className="mt-4 text-xs tracking-widest text-white/35 lowercase">
                {footer.tagline}
              </p>
            </div>

            <nav aria-label={footer.quickLinksLabel}>
              <p className="label-tag text-white/35">{footer.quickLinksLabel}</p>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                {footer.quickLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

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
              <ul className="mt-1 space-y-3 text-sm text-white/60 sm:mt-9">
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

          <div className="mt-6 flex flex-col gap-3 border-t border-white/8 pt-4 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/35">{hero.heroLine}</p>
          </div>
        </div>
      </div>
    </section>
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
        className={`mt-2.5 w-full border-b bg-transparent pb-1.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/25 ${error ? 'border-white' : 'border-white/20 focus:border-white'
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
