import { useEffect, useState } from 'react'
import { contact, footer, hero } from '../data/content'
import '../styles/inner-theme.css'

const MARQUEE_ROW_1 = [
  'Workspaces',
  'Studios',
  'Event Halls',
  'Hospitality',
  'Startups',
  'Workspaces',
  'Studios',
  'Event Halls',
  'Hospitality',
  'Startups',
]

const MARQUEE_ROW_2 = [
  'Calicut',
  '45,000+ sq. ft.',
  '10 Floors',
  '300+ Workstations',
  'RAC Tower',
  'Calicut',
  '45,000+ sq. ft.',
  '10 Floors',
  '300+ Workstations',
  'RAC Tower',
]

/**
 * Shared wrapper for all inner pages (/about, /floors, /facilities, /startup, /gallery, /contact).
 * Provides:
 * - Scoped .inner-page theme & CSS variables
 * - Top scroll progress bar
 * - Floating blurred gradient orbs & radial-faded dot grid
 * - Marquee strip
 * - Gradient CTA banner + dark footer
 */
export default function InnerLayout({
  children,
  ctaTitle = 'Find Your Place at RAC Tower.',
  ctaBody = "Explore workspaces, studios, event halls or our startup program in Calicut.",
  ctaPrimaryLabel = 'Enquire Now',
  ctaSecondaryLabel = 'Book a Visit',
  onPrimaryClick,
  onSecondaryClick,
  onNavigateHash,
  onNavigatePage,
}) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="inner-page">
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-white/10"
      >
        <div
          className="h-full bg-white transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Shared Ambient Orbs & Dot Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="ip-dot-grid absolute inset-0 opacity-45" />
        <div
          className="ip-orb-a absolute -top-32 -left-32 hidden h-[460px] w-[460px] rounded-full opacity-15 blur-3xl md:block"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 70%)' }}
        />
        <div
          className="ip-orb-b absolute right-0 bottom-1/4 hidden h-[520px] w-[520px] rounded-full opacity-10 blur-3xl md:block"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)' }}
        />
      </div>

      {/* Page Content */}
      <div className="relative z-10">
        {children}

        {/* Dual Opposite-Direction Marquee Bands (#9) */}
        <div className="space-y-3 overflow-hidden border-t border-white/10 bg-[#0a0a0a] py-6">
          <div className="ip-marquee-track items-center gap-10">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
              <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-xl font-semibold tracking-tight text-white/80 sm:text-2xl">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" aria-hidden="true" />
              </span>
            ))}
          </div>
          <div className="ip-marquee-track-reverse items-center gap-10">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
              <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-serif text-lg italic text-white/45 sm:text-xl">
                  {item}
                </span>
                <span className="h-px w-6 bg-white/20" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {/* Gradient & Animated CTA Banner */}
        <section className="relative overflow-hidden border-t border-white/10 bg-black py-20 sm:py-28">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="ip-glass-card relative overflow-hidden p-6 sm:p-12 lg:p-16">
              {/* Animated photo + radial gradient sweep + subtle grid */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <img
                  src="/assets/tower-bg.jpg"
                  alt=""
                  loading="lazy"
                  className="ip-cta-bg h-full w-full object-cover object-center opacity-25"
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/75 to-black/85" />
                <div
                  className="ip-cta-glow absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, transparent 75%)',
                  }}
                />
                <div className="grain absolute inset-0" />
              </div>

              <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="label-tag text-white/55">RAC Tower · Calicut</p>
                  <h2 className="text-xxl balance mt-4 text-white">{ctaTitle}</h2>
                  <p className="pretty mt-4 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                    {ctaBody}
                  </p>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      onPrimaryClick
                        ? onPrimaryClick()
                        : onNavigatePage
                          ? onNavigatePage('/contact')
                          : onNavigateHash?.('#waitlist')
                    }
                    className="ip-btn-primary"
                  >
                    {ctaPrimaryLabel}
                    <ArrowIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSecondaryClick
                        ? onSecondaryClick()
                        : onNavigateHash
                          ? onNavigateHash('#waitlist')
                          : onNavigatePage?.('/contact')
                    }
                    className="ip-btn-outline"
                  >
                    {ctaSecondaryLabel}
                    <ArrowIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Footer (existing links kept) */}
        <footer className="border-t border-white/10 bg-black px-5 pt-16 pb-10 sm:px-10 sm:pt-20 lg:px-16">
          <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
            <div>
              <img src="/assets/rac-logo-white.svg" alt="RAC" className="h-6 w-auto" />
              <p className="mt-4 text-xs tracking-widest text-white/35 lowercase">{footer.tagline}</p>
            </div>

            <nav aria-label={footer.quickLinksLabel}>
              <p className="label-tag text-white/35">{footer.quickLinksLabel}</p>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                {footer.quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (onNavigateHash) {
                          e.preventDefault()
                          onNavigateHash(link.href)
                        }
                      }}
                      className="transition-colors hover:text-white"
                    >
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
