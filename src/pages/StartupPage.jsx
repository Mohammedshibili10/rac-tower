import { useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { startupPage } from '../data/content'
import InnerLayout from '../components/InnerLayout'
import InnerHero from '../components/InnerHero'
import CountUp from '../components/CountUp'

const COHORT_IMAGES = [
  '/images/startup-founders.jpg',
  '/images/startup-team.jpg',
  '/images/story-founders-team.jpg',
]

/**
 * Page 5 — RAC Startup Program (/startup).
 * Rotates through 5 distinct layouts (zero repeated card grids):
 * 1. InnerHero (#1)
 * 2. Parallax Stats Strip (#8)
 * 3. Tabs with Crossfading Image (#11) for Who Can Apply
 * 4. Floating-Image Collage (#12) for Support & Services
 * 5. Center-Line Alternating Vertical Timeline (#7) for Selection Process
 */
export default function StartupPage({ onNavigateHash, onNavigatePage }) {
  const [cohortTab, setCohortTab] = useState(0)

  const root = useGsapContext(() => {
    gsap.to('.sp-stats-bg', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.sp-stats-sec',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    // #12 Parallax drift on floating collage images
    gsap.to('.sp-float-1', {
      yPercent: -14,
      ease: 'none',
      scrollTrigger: { trigger: '.sp-collage-sec', start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.to('.sp-float-2', {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: { trigger: '.sp-collage-sec', start: 'top bottom', end: 'bottom top', scrub: true },
    })

    // #7 Vertical timeline fill
    gsap.fromTo(
      '.sp-center-fill',
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.sp-timeline',
          start: 'top 75%',
          end: 'bottom 80%',
          scrub: true,
        },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { whoCanApply, support, selection, cta } = startupPage

  return (
    <InnerLayout
      ctaTitle={cta.prompt}
      ctaBody="Submit your startup application or schedule a walkthrough with our team."
      ctaPrimaryLabel={cta.button}
      ctaSecondaryLabel="Book a Visit"
      onNavigateHash={onNavigateHash}
      onNavigatePage={onNavigatePage}
    >
      <div ref={root}>
        {/* 1. FULL-SCREEN HERO (#1) */}
        <InnerHero
          breadcrumb="Startup Program"
          eyebrow={startupPage.eyebrow}
          title={startupPage.headline}
          subtitle={startupPage.intro}
          bgImage="/images/startup-founders.jpg"
          onHomeClick={() => onNavigatePage?.('/')}
        />

        {/* 2. PARALLAX STATS STRIP (#8) — No cards */}
        <section className="sp-stats-sec relative overflow-hidden border-t border-white/10 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/images/startup-founders.jpg"
              alt=""
              className="sp-stats-bg h-[125%] w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-black/75" />
          </div>

          <div className="relative z-10 px-5 sm:px-10 lg:px-16">
            <div className="grid gap-10 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="pt-6 sm:pt-0 sm:pr-8">
                <p className="label-tag text-[#a1a1aa]">Peer Environment</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={50} prefix="30–" />
                </p>
                <p className="mt-2 text-sm text-white/55">Founders Per Floor</p>
              </div>
              <div className="pt-6 sm:px-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">Growth Roadmap</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={12} suffix="–18" />
                </p>
                <p className="mt-2 text-sm text-white/55">Month Structured Path</p>
              </div>
              <div className="pt-6 sm:pl-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">Selection Route</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={4} />
                </p>
                <p className="mt-2 text-sm text-white/55">Steps to Onboard</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TABS WITH CROSSFADING IMAGE — WHO CAN APPLY? (#11) */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="label-tag text-[#a1a1aa]">{whoCanApply.eyebrow}</p>
                <h2 className="text-xxl balance mt-4 text-white">{whoCanApply.title}</h2>

                <div className="mt-10 divide-y divide-white/12 border-t border-b border-white/12">
                  {whoCanApply.items.map((item, i) => {
                    const isOpen = cohortTab === i
                    return (
                      <div
                        key={item.title}
                        onMouseEnter={() => setCohortTab(i)}
                        className="py-5"
                      >
                        <button
                          type="button"
                          onClick={() => setCohortTab(i)}
                          onFocus={() => setCohortTab(i)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <span className="flex items-center gap-4">
                            <span className="font-mono text-xs text-white/40">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`font-display text-xl font-medium transition-colors duration-300 sm:text-2xl ${
                                isOpen ? 'text-white' : 'text-white/60 hover:text-white'
                              }`}
                            >
                              {item.title}
                            </span>
                          </span>
                          <span className="font-mono text-lg text-white/50">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="pretty pt-3 pl-9 text-base leading-relaxed text-[#a1a1aa]">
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
                    key={COHORT_IMAGES[cohortTab]}
                    src={COHORT_IMAGES[cohortTab]}
                    alt={whoCanApply.items[cohortTab].title}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-opacity duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FLOATING-IMAGE COLLAGE — SUPPORT AND SERVICES (#12) */}
        <section className="sp-collage-sec relative overflow-hidden border-t border-white/10 bg-[#0a0a0a] py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
              {/* Floating Parallax Collage */}
              <div className="relative hidden h-[520px] lg:col-span-5 lg:block">
                <img
                  src="/images/startup-team.jpg"
                  alt=""
                  loading="lazy"
                  className="sp-float-1 absolute top-4 left-0 w-[68%] border border-white/15 object-cover shadow-2xl"
                />
                <img
                  src="/images/story-founders-team.jpg"
                  alt=""
                  loading="lazy"
                  className="sp-float-2 absolute right-0 bottom-4 w-[66%] border border-white/20 object-cover shadow-2xl"
                />
              </div>

              {/* Support & Services Editorial Breakdown */}
              <div className="space-y-10 lg:col-span-7">
                <div>
                  <p className="label-tag text-[#a1a1aa]">{support.eyebrow}</p>
                  <h2 className="text-xxl balance mt-4 text-white">{support.title}</h2>
                </div>

                <div className="divide-y divide-white/12 border-t border-b border-white/12">
                  <div className="py-6">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {support.growthManager.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#a1a1aa]">{support.growthManager.lead}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {support.growthManager.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-white/85">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="py-6">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {support.onboarding.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#a1a1aa]">{support.onboarding.lead}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {support.onboarding.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-white/85">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="py-6">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {support.roadmap.title}
                    </h3>
                    <p className="pretty mt-2 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                      {support.roadmap.detail}
                    </p>
                  </div>

                  <div className="py-6">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {support.peerEnvironment.title}
                    </h3>
                    <p className="pretty mt-2 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                      {support.peerEnvironment.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CENTER-LINE ALTERNATING VERTICAL TIMELINE — SELECTION PROCESS (#7) */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="text-center">
              <p className="label-tag text-[#a1a1aa]">{selection.eyebrow}</p>
              <h2 className="text-xxl balance mt-4 text-white">{selection.title}</h2>
            </div>

            <div className="sp-timeline relative mt-16 space-y-16 sm:mt-20">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-px bg-white/15 lg:left-1/2 lg:-translate-x-1/2"
              />
              <div
                aria-hidden="true"
                className="sp-center-fill absolute top-0 bottom-0 left-0 w-px bg-white lg:left-1/2 lg:-translate-x-1/2"
              />

              {selection.steps.map((step, i) => {
                const isRight = i % 2 === 1
                return (
                  <div
                    key={step.title}
                    className="relative grid pl-8 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2 -left-[6px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white bg-black lg:left-1/2 lg:-translate-x-1/2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className={isRight ? 'lg:col-start-2 lg:pl-8' : 'lg:pr-8 lg:text-right'}>
                      <span className="font-mono text-xs text-white/45">
                        STEP {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl-display mt-2 font-semibold text-white">{step.title}</h3>
                      <p className="pretty mt-3 text-base leading-relaxed text-[#a1a1aa]">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </InnerLayout>
  )
}
