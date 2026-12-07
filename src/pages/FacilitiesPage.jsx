import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsapContext } from '../lib/useGsap'
import { prefersReducedMotion } from '../lib/smoothScroll'
import { facilitiesData } from '../data/facilitiesData'
import { contact, footer, hero } from '../data/content'
import { FacilityIcon, TERM_ICON } from '../lib/facilityIcons'
import CountUp from '../components/CountUp'
import '../styles/inner-theme.css'
import '../styles/facilities-journey.css'

gsap.registerPlugin(ScrollTrigger)

const MARQUEE_ROW_A = [
  'Work Space',
  'Podcast Studios',
  '100-Seater Convention Hall',
  'Richersip Cafe',
  'Work Space',
  'Podcast Studios',
  '100-Seater Convention Hall',
  'Richersip Cafe',
]

const MARQUEE_ROW_B = [
  'Private Offices',
  'Video Production',
  '40-Seater Round-Table',
  'Rooftop Restaurant',
  'Private Offices',
  'Video Production',
  '40-Seater Round-Table',
  'Rooftop Restaurant',
]

/**
 * Completely rebuilt Facilities Page — "THE TOWER, FLOOR BY FLOOR".
 */
export default function FacilitiesPage({ onNavigateHash, onNavigatePage }) {
  const [scrollPct, setScrollPct] = useState(0)
  const [activeTab, setActiveTab] = useState(0)

  const hHostRef = useRef(null)
  const hHostTrackRef = useRef(null)
  const magnetRef = useRef(null)
  const reduced = useRef(prefersReducedMotion()).current

  const chWork = facilitiesData.chapters[0]
  const chCreate = facilitiesData.chapters[1]
  const chHost = facilitiesData.chapters[2]
  const chRecharge = facilitiesData.chapters[3]

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const root = useGsapContext(() => {
    if (!reduced) {
      gsap.fromTo('.fj-hero-img', { scale: 1.18 }, { scale: 1, duration: 2.2, ease: 'power2.out' })
      gsap.fromTo(
        '.fj-hero-word',
        { yPercent: 110 },
        { yPercent: 0, stagger: 0.08, duration: 1, ease: 'power4.out', delay: 0.1 },
      )
      gsap.fromTo(
        '.fj-hero-line',
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 1.2, ease: 'power3.out', delay: 0.45 },
      )

      gsap.fromTo(
        '.fj-manifesto-fill',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#fac-manifesto',
            start: 'top 75%',
            end: 'center center',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        '.fj-work-clip',
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#fac-work', start: 'top 75%' },
        },
      )

      gsap.to('.fj-create-bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#fac-create',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.fromTo(
        '.fj-create-glass',
        { autoAlpha: 0, x: 56 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#fac-create', start: 'top 65%' },
        },
      )

      gsap.fromTo(
        '.fj-host-clip',
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#fac-host', start: 'top 75%' },
        },
      )

      gsap.to('.fj-col-up', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: '#fac-recharge', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.fj-col-down', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: '#fac-recharge', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onMagnetMove = (e) => {
    if (reduced || !magnetRef.current) return
    const rect = magnetRef.current.getBoundingClientRect()
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.25
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.25
    gsap.to(magnetRef.current, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' })
  }

  const onMagnetLeave = () => {
    if (!magnetRef.current) return
    gsap.to(magnetRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
  }

  return (
    <div ref={root} className="fac-journey inner-page">
      {/* Top Scroll Progress Bar */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[2px] bg-white/10">
        <div className="h-full bg-white transition-[width] duration-75" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* 1. HERO */}
      <section
        id="fac-hero"
        className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-16 text-center sm:px-10"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={facilitiesData.hero.image}
            alt={facilitiesData.hero.imageAlt}
            className="fj-hero-img h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/35 to-black" />
          <div className="grain absolute inset-0" />
        </div>

        <div className="relative z-10 max-w-5xl">
          <p className="label-tag text-white/60">{facilitiesData.hero.eyebrow}</p>
          <h1 className="text-inner-hero mt-5 text-white">
            <span className="split-mask">
              <span className="fj-hero-word block">{facilitiesData.hero.title}</span>
            </span>
          </h1>
          <p className="text-editorial mt-6 text-white/90">{facilitiesData.hero.headline}</p>
          <p className="pretty mx-auto mt-3 max-w-xl text-base text-[#a1a1aa] sm:text-lg">
            {facilitiesData.hero.intro}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="fj-hero-line absolute bottom-0 left-1/2 h-24 w-px -translate-x-1/2 bg-linear-to-b from-white via-white/70 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.7)]"
        />
      </section>

      {/* 2. MANIFESTO */}
      <section
        id="fac-manifesto"
        className="relative overflow-hidden border-t border-white/10 py-24 sm:py-36"
      >
        <div className="fj-dot-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="relative mx-auto max-w-6xl">
            <h2 className="text-giant fj-outline-word balance text-center select-none">
              {facilitiesData.manifesto.text}
            </h2>
            <h2
              aria-hidden="true"
              className="fj-manifesto-fill text-giant balance pointer-events-none absolute inset-0 text-center text-white"
            >
              {facilitiesData.manifesto.text}
            </h2>
          </div>

          <div className="mt-20 grid gap-10 divide-y divide-white/15 border-t border-white/15 pt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {facilitiesData.manifesto.stats.map((st) => (
              <div key={st.label} className="pt-6 text-center sm:pt-0">
                <p className="font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={st.end} suffix={st.suffix} />
                </p>
                <p className="label-tag mt-3 text-[#a1a1aa]">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CHAPTER 01 · WORK SPACE */}
      <section
        id={chWork.id}
        className="relative border-t border-white/10 bg-black py-24 sm:py-32"
      >
        <div className="fj-blueprint-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="label-tag text-[#a1a1aa]">{chWork.floorLabel}</p>
                  <h2 className="text-xxl mt-2 text-white">{chWork.name}</h2>
                </div>
                <span className="fj-outline-word font-display text-7xl leading-none font-bold sm:text-8xl">
                  {chWork.number}
                </span>
              </div>

              <div className="fj-work-clip mt-6 overflow-hidden border border-white/15">
                <img
                  src={chWork.image}
                  alt={chWork.imageAlt}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-10 lg:col-span-6 lg:pl-8">
              <p className="pretty text-xl leading-relaxed text-white/85 sm:text-2xl">
                {chWork.intro}
              </p>

              <div className="border-t border-b border-white/15 py-6">
                <span className="font-display text-5xl font-bold text-white sm:text-6xl">
                  {chWork.specNumber}
                </span>
                <p className="label-tag mt-2 text-[#a1a1aa]">{chWork.specLabel}</p>
              </div>

              <ul className="divide-y divide-white/10">
                {chWork.items.map((item) => (
                  <li key={item.term} className="flex items-start gap-4 py-5">
                    <span className="mt-1 text-white/80">
                      <FacilityIcon name={TERM_ICON[item.term]} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-white">{item.term}</h3>
                      <p className="mt-1 text-sm text-[#a1a1aa] sm:text-base">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigatePage?.('/contact')}
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Enquire About Work Space →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MARQUEE BAND */}
      <div className="space-y-3 overflow-hidden border-t border-b border-white/10 bg-[#0a0a0a] py-7">
        <div className="fj-marquee-l items-center gap-10">
          {[...MARQUEE_ROW_A, ...MARQUEE_ROW_A].map((txt, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="fj-outline-word font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {txt}
              </span>
              <span className="h-2 w-2 rounded-full bg-white/30" />
            </span>
          ))}
        </div>
        <div className="fj-marquee-r items-center gap-10">
          {[...MARQUEE_ROW_B, ...MARQUEE_ROW_B].map((txt, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-2xl italic text-white/45 sm:text-3xl">{txt}</span>
              <span className="h-px w-8 bg-white/20" />
            </span>
          ))}
        </div>
      </div>

      {/* 5. CHAPTER 02 · CREATE */}
      <section
        id={chCreate.id}
        className="relative flex min-h-svh items-center overflow-hidden border-t border-white/10 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={chCreate.image}
            alt={chCreate.imageAlt}
            loading="lazy"
            className="fj-create-bg h-[125%] w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/85" />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label-tag text-white/60">{chCreate.floorLabel}</p>
              <h2 className="text-giant mt-3 text-white">{chCreate.name}</h2>
              <p className="pretty mt-5 text-lg text-white/80">{chCreate.intro}</p>
              <div className="mt-8 flex items-baseline gap-4">
                <span className="font-display text-5xl font-bold text-white">{chCreate.specNumber}</span>
                <span className="label-tag text-white/60">{chCreate.specLabel}</span>
              </div>
            </div>

            <div className="fj-create-glass border border-white/15 bg-black/65 p-5 backdrop-blur-xl sm:p-8 lg:col-span-7 lg:p-10">
              <ul className="divide-y divide-white/12">
                {chCreate.items.map((item) => (
                  <li key={item.term} className="flex items-start gap-4 py-4">
                    <span className="mt-1 text-white">
                      <FacilityIcon name={TERM_ICON[item.term]} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-medium text-white sm:text-xl">
                        {item.term}
                      </h3>
                      <p className="mt-1 text-sm text-[#a1a1aa]">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigatePage?.('/contact')}
                className="mt-8 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
              >
                Enquire About Studios →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CHAPTER 03 · MEET & HOST — Sticky Split (same clean structure as Work Space) */}
      <section
        id={chHost.id}
        className="relative border-t border-white/10 bg-[#050505] py-24 sm:py-32"
      >
        <div className="fj-blueprint-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="label-tag text-[#a1a1aa]">{chHost.floorLabel}</p>
                  <h2 className="text-xxl mt-2 text-white">{chHost.name}</h2>
                </div>
                <span className="fj-outline-word font-display text-7xl leading-none font-bold sm:text-8xl">
                  {chHost.number}
                </span>
              </div>

              <div className="fj-host-clip mt-6 overflow-hidden border border-white/15">
                <img
                  src={chHost.image}
                  alt={chHost.imageAlt}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-10 lg:col-span-6 lg:pl-8">
              <p className="pretty text-xl leading-relaxed text-white/85 sm:text-2xl">
                {chHost.intro}
              </p>

              <div className="border-t border-b border-white/15 py-6">
                <span className="font-display text-5xl font-bold text-white sm:text-6xl">
                  {chHost.specNumber}
                </span>
                <p className="label-tag mt-2 text-[#a1a1aa]">{chHost.specLabel}</p>
              </div>

              <ul className="divide-y divide-white/10">
                {chHost.items.map((item) => (
                  <li key={item.term} className="flex items-start gap-4 py-5">
                    <span className="mt-1 text-white/80">
                      <FacilityIcon name={TERM_ICON[item.term]} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-white">{item.term}</h3>
                      <p className="mt-1 text-sm text-[#a1a1aa] sm:text-base">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigatePage?.('/contact')}
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Enquire About Event Halls →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CHAPTER 04 · RECHARGE & CONNECT */}
      <section
        id={chRecharge.id}
        className="relative overflow-hidden border-t border-white/10 bg-black py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="fj-orb pointer-events-none absolute top-1/4 left-1/4 hidden h-[420px] w-[420px] rounded-full opacity-15 blur-3xl md:block"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.24) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="label-tag text-[#a1a1aa]">{chRecharge.floorLabel}</p>
              <h2 className="text-xxl mt-3 text-white">{chRecharge.name}</h2>
              <p className="pretty mt-3 text-base text-[#a1a1aa]">{chRecharge.intro}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {chRecharge.items.map((item, i) => (
                  <button
                    key={item.term}
                    type="button"
                    onMouseEnter={() => setActiveTab(i)}
                    onClick={() => setActiveTab(i)}
                    className={`border px-4 py-2 text-xs font-medium transition-colors ${activeTab === i
                      ? 'border-white bg-white text-black'
                      : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                      }`}
                  >
                    {item.term}
                  </button>
                ))}
              </div>

              <div className="mt-8 border-l-2 border-white pl-5">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {chRecharge.items[activeTab]?.term}
                </h3>
                <p className="pretty mt-2 text-base text-[#a1a1aa]">
                  {chRecharge.items[activeTab]?.detail}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <div>
                  <span className="font-display text-4xl font-bold text-white">{chRecharge.specNumber}</span>
                  <span className="label-tag ml-3 text-[#a1a1aa]">{chRecharge.specLabel}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigatePage?.('/contact')}
                className="mt-8 inline-flex items-center gap-3 border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Enquire About Wellness &amp; Dining →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
              <div className="fj-col-up overflow-hidden border border-white/15 sm:col-span-7">
                <img
                  key={chRecharge.tabImages[activeTab]}
                  src={chRecharge.tabImages[activeTab]}
                  alt={chRecharge.items[activeTab]?.term}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-opacity duration-500"
                />
              </div>
              <div className="fj-col-down grid grid-cols-2 gap-4 sm:col-span-5 sm:flex sm:flex-col sm:justify-end sm:pt-12">
                <img
                  src="/images/recharge-cafe.jpg"
                  alt="Richersip Cafe"
                  loading="lazy"
                  className="aspect-square w-full border border-white/15 object-cover"
                />
                <img
                  src="/images/recharge-restaurant.jpg"
                  alt="Rooftop Restaurant"
                  loading="lazy"
                  className="aspect-[16/10] w-full border border-white/15 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA — Matching InnerLayout CTA Banner */}
      <section id="fac-cta" className="relative overflow-hidden border-t border-white/10 bg-black py-14 sm:py-20">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="ip-glass-card relative overflow-hidden p-6 sm:p-12 lg:p-16">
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
                <h2 className="text-xxl balance mt-4 text-white">{facilitiesData.cta.prompt}</h2>
                <p className="pretty mt-4 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                  {facilitiesData.cta.body}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <button
                  ref={magnetRef}
                  type="button"
                  onPointerMove={onMagnetMove}
                  onPointerLeave={onMagnetLeave}
                  onClick={() => onNavigatePage?.('/contact')}
                  className="ip-btn-primary"
                >
                  {facilitiesData.cta.button}
                  <ArrowIcon />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHash?.('#waitlist')}
                  className="ip-btn-outline"
                >
                  Book a Visit
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Dark Footer */}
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
