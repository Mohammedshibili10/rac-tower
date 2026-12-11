import { useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsapContext } from '../lib/useGsap'
import { aboutPage, whyDifferent, positioning, startupTeaser } from '../data/content'
import InnerLayout from '../components/InnerLayout'
import InnerHero from '../components/InnerHero'
import CountUp from '../components/CountUp'

gsap.registerPlugin(ScrollTrigger)

const DIFF_IMAGES = [
  '/images/work-open-plan.jpg',
  '/images/create-video.jpg',
  '/images/work-coworking.jpg',
  '/images/startup-founders.jpg',
  '/images/work-boardroom.jpg',
]

const POS_IMAGES = [
  '/assets/tower-night.jpg',
  '/images/work-open-plan.jpg',
  '/images/recharge-restaurant.jpg',
  '/images/startup-founders.jpg',
  '/images/work-coworking.jpg',
  '/images/work-offices.jpg',
  '/images/work-boardroom.jpg',
]

const CALICUT_IMAGES = [
  '/assets/tower-day.jpg',
  '/images/work-discussion.jpg',
  '/images/work-offices.jpg',
  '/images/host-convention.jpg',
  '/images/create-tech-lab.jpg',
  '/images/why-floors.jpg',
]

/**
 * Page 2 — About RAC Tower (/about).
 * Rotates through 6 distinct layouts with zero repeated card grids:
 * 1. InnerHero (#1)
 * 2. Parallax Stats Strip (#8)
 * 3. Big Editorial Outlined Typography Fill (#3)
 * 4. Numbered List Rows with Hover Image (#5)
 * 5. Sticky Split Screen (#2)
 * 6. Accordion with Crossfading Image (#11)
 */
export default function AboutPage({ onNavigateHash, onNavigatePage }) {
  const [hoveredDiff, setHoveredDiff] = useState(null)
  const [activePos, setActivePos] = useState(0)
  const [openCalicut, setOpenCalicut] = useState(0)

  const root = useGsapContext(() => {
    // #8 Parallax image on stats strip
    gsap.to('.ab-stats-bg', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.ab-stats-sec',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    // #3 Outlined typography fill on scroll
    gsap.fromTo(
      '.ab-outline-fill',
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        ease: 'none',
        scrollTrigger: {
          trigger: '.ab-editorial-sec',
          start: 'top 75%',
          end: 'center center',
          scrub: true,
        },
      },
    )

    // #5 Self-drawing lines on numbered rows
    gsap.utils.toArray('.ab-num-row').forEach((row) => {
      const line = row.querySelector('.ab-draw-line')
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 85%' },
          },
        )
      }
    })

    // #2 Scroll-synced split screen items
    gsap.utils.toArray('.ab-pos-step').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActivePos(i),
        onEnterBack: () => setActivePos(i),
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <InnerLayout
      ctaTitle={aboutPage.cta.title}
      ctaBody={`${aboutPage.cta.body} ${aboutPage.cta.subBody}`}
      ctaPrimaryLabel={aboutPage.cta.primaryCta}
      ctaSecondaryLabel={aboutPage.cta.secondaryCta}
      onNavigateHash={onNavigateHash}
      onNavigatePage={onNavigatePage}
    >
      <div ref={root}>
        {/* 1. FULL-SCREEN HERO (#1) */}
        <InnerHero
          breadcrumb="About"
          title={aboutPage.headline}
          subtitle={aboutPage.intro}
          bgImage="/assets/tower-day.jpg"
          onHomeClick={() => onNavigatePage?.('/')}
        />

        {/* 2. STATS STRIP OVER DARK PARALLAX IMAGE (#8) — No cards */}
        <section className="ab-stats-sec relative overflow-hidden border-t border-white/10 py-20 sm:py-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/assets/tower-night.jpg"
              alt=""
              className="ab-stats-bg h-[125%] w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>

          <div className="relative z-10 px-5 sm:px-10 lg:px-16">
            <div className="grid gap-10 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="pt-6 sm:pt-0 sm:pr-8">
                <p className="label-tag text-[#a1a1aa]">Total Built-up Area</p>
                <p className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  <CountUp end={45000} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-white/55">Square Feet in Calicut</p>
              </div>
              <div className="pt-6 sm:px-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">Dedicated Business Spaces</p>
                <p className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  <CountUp end={10} />
                </p>
                <p className="mt-2 text-sm text-white/55">Purpose-Built Floors</p>
              </div>
              <div className="pt-6 sm:pl-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">For Professionals &amp; Teams</p>
                <p className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  <CountUp end={300} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-white/55">Workstations</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BIG EDITORIAL OUTLINED TYPOGRAPHY THAT FILLS ON SCROLL (#3) */}
        <section className="ab-editorial-sec border-t border-white/10 py-24 sm:py-36">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="label-tag text-[#a1a1aa]">{aboutPage.eyebrow}</p>
                <div className="relative mt-5">
                  <h2 className="text-giant ip-outline-text select-none">
                    {aboutPage.whatIsTitle}
                  </h2>
                  <h2
                    aria-hidden="true"
                    className="ab-outline-fill text-giant pointer-events-none absolute inset-0 text-white"
                  >
                    {aboutPage.whatIsTitle}
                  </h2>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <p className="pretty text-lg leading-relaxed text-[#a1a1aa] sm:text-xl">
                  {aboutPage.whatIsBody}
                </p>
                <p className="pretty border-l border-white/30 pl-5 text-base leading-relaxed text-white/80">
                  {aboutPage.whatIsSecondary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. NUMBERED LIST ROWS WITH HOVER IMAGE REVEAL (#5) — No boxes */}
        <section className="border-t border-white/10 bg-[#0a0a0a] py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <p className="label-tag text-[#a1a1aa]">{whyDifferent.eyebrow}</p>
            <h2 className="text-xxl balance mt-4 text-white">{whyDifferent.title}</h2>

            <div className="mt-14">
              {whyDifferent.items.map((item, i) => {
                const isOpen = hoveredDiff === i
                return (
                  <div
                    key={item.term}
                    onMouseEnter={() => setHoveredDiff(i)}
                    onMouseLeave={() => setHoveredDiff(null)}
                    className="ab-num-row group relative py-8"
                  >
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="flex items-baseline gap-6 lg:col-span-5">
                        <span className="font-mono text-2xl font-bold text-white/25 transition-colors group-hover:text-white sm:text-3xl">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                          {item.term}
                        </h3>
                      </div>

                      <p className="pretty text-base leading-relaxed text-[#a1a1aa] lg:col-span-5">
                        {item.detail}
                      </p>

                      <div className="hidden justify-end lg:col-span-2 lg:flex">
                        <img
                          src={DIFF_IMAGES[i]}
                          alt=""
                          loading="lazy"
                          className={`h-20 w-32 object-cover transition-all duration-400 ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                            }`}
                        />
                      </div>
                    </div>

                    <div className="ab-draw-line mt-8 h-px w-full bg-white/15 transition-colors group-hover:bg-white/40" />
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 5. SPLIT SCREEN — STICKY IMAGE + SCROLLING TEXT (#2) */}
        <section className="border-t border-white/10 py-16 sm:py-24 lg:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            {/* Mobile layout: each item displays its own image card so imagery stays visible while scrolling */}
            <div className="lg:hidden">
              <p className="label-tag text-[#a1a1aa]">{positioning.title}</p>

              <div className="mt-6 space-y-5">
                {positioning.rows.map((row, i) => (
                  <article
                    key={row.is}
                    className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={POS_IMAGES[i % POS_IMAGES.length]}
                        alt={row.is}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
                      <p className="label-tag absolute bottom-3 left-4 text-white/80">
                        {String(i + 1).padStart(2, '0')} · {positioning.isLabel}
                      </p>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold leading-snug text-white">
                        {row.is}
                      </h3>
                      {row.isNot && (
                        <p className="mt-2.5 text-sm text-[#a1a1aa] line-through decoration-white/35">
                          {positioning.isNotLabel}: {row.isNot}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-sm text-[#a1a1aa]">{positioning.floorPrompt.question}</span>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('/floors')}
                  className="label-tag text-white underline underline-offset-4 hover:opacity-80"
                >
                  {positioning.floorPrompt.cta} →
                </button>
              </div>
            </div>

            {/* Desktop layout: sticky image + scrolling text */}
            <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <p className="label-tag text-[#a1a1aa]">{positioning.title}</p>
                <div className="mt-6 overflow-hidden border border-white/15">
                  <img
                    key={POS_IMAGES[activePos]}
                    src={POS_IMAGES[activePos]}
                    alt={positioning.rows[activePos]?.is}
                    className="aspect-[4/5] w-full object-cover transition-opacity duration-500"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm text-[#a1a1aa]">{positioning.floorPrompt.question}</span>
                  <button
                    type="button"
                    onClick={() => onNavigatePage?.('/floors')}
                    className="label-tag text-white underline underline-offset-4 hover:opacity-80"
                  >
                    {positioning.floorPrompt.cta} →
                  </button>
                </div>
              </div>

              <div className="space-y-10 lg:col-span-7 lg:pl-8">
                {positioning.rows.map((row, i) => (
                  <div
                    key={row.is}
                    onMouseEnter={() => setActivePos(i)}
                    className={`ab-pos-step border-l-2 py-6 pl-6 transition-all duration-400 ${activePos === i ? 'border-white opacity-100' : 'border-white/15 opacity-45'
                      }`}
                  >
                    <p className="label-tag text-white/50">
                      {String(i + 1).padStart(2, '0')} · {positioning.isLabel}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {row.is}
                    </h3>
                    {row.isNot && (
                      <p className="mt-3 text-sm text-[#a1a1aa] line-through decoration-white/35 sm:text-base">
                        {positioning.isNotLabel}: {row.isNot}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STARTUP PROGRAM TEASER (Above Location Advantage) */}
        <section className="relative overflow-hidden border-t border-white/10 bg-[#0a0a0a] py-20 sm:py-28">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
                  <p className="label-tag text-white/60">{startupTeaser.eyebrow}</p>
                </div>

                <h2 className="text-xxl balance mt-5 text-white">{startupTeaser.title}</h2>
                <p className="pretty mt-5 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                  {startupTeaser.body}
                </p>

                <div className="mt-8">
                  <a
                    href="https://portal.racstartup.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ip-btn-primary w-full sm:w-auto"
                  >
                    {startupTeaser.cta}
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
                      <path
                        d="M1 8h13m0 0-4.5-4.5M14 8l-4.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <a
                  href="https://portal.racstartup.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-2xl border border-white/15 bg-black"
                >
                  <img
                    src="/images/startup-founders.jpg"
                    alt="Founders collaborating in the RAC Startup Program"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 flex items-center justify-between">
                    <span className="label-tag text-white/85">RAC Startup Portal</span>
                    <span className="font-mono text-xs text-white/70 transition-transform duration-300 group-hover:translate-x-1">
                      portal.racstartup.com →
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. ACCORDION WITH CROSSFADING IMAGE — WHY CALICUT? (#11) */}
        <section className="border-t border-white/10 bg-black py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="label-tag text-[#a1a1aa]">{aboutPage.whyCalicut.eyebrow}</p>
                <h2 className="text-xxl balance mt-4 text-white">{aboutPage.whyCalicut.title}</h2>
                <p className="pretty mt-4 text-base text-[#a1a1aa] sm:text-lg">
                  {aboutPage.whyCalicut.subtitle}
                </p>

                <div className="mt-10 divide-y divide-white/12 border-t border-b border-white/12">
                  {aboutPage.whyCalicut.items.map((item, i) => {
                    const isOpen = openCalicut === i
                    return (
                      <div
                        key={item.term}
                        onMouseEnter={() => setOpenCalicut(i)}
                        className="py-4"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenCalicut(i)}
                          onFocus={() => setOpenCalicut(i)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <span className="flex items-center gap-4">
                            <span className="font-mono text-xs text-white/40">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`font-display text-lg font-medium transition-colors duration-300 sm:text-xl ${isOpen ? 'text-white' : 'text-white/65 hover:text-white'
                                }`}
                            >
                              {item.term}
                            </span>
                          </span>
                          <span className="font-mono text-lg text-white/50">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                        <div
                          className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                        >
                          <div className="overflow-hidden">
                            <p className="pretty pt-3 pl-9 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden border border-white/15">
                  <img
                    key={CALICUT_IMAGES[openCalicut]}
                    src={CALICUT_IMAGES[openCalicut]}
                    alt={aboutPage.whyCalicut.items[openCalicut]?.term}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-opacity duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </InnerLayout>
  )
}
