import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { floorsPage, ui } from '../data/content'
import InnerLayout from '../components/InnerLayout'
import InnerHero from '../components/InnerHero'
import CountUp from '../components/CountUp'

/**
 * Page 3 — Floors & Spaces (/floors).
 * Rotates through 4 distinct layouts:
 * 1. InnerHero (#1)
 * 2. Parallax Stats Strip (#8)
 * 3. Center-Line Alternating Vertical Timeline (#7)
 * 4. Editorial Quote Statement (#13)
 */
export default function FloorsPage({ onNavigateHash, onNavigatePage }) {
  const root = useGsapContext(() => {
    gsap.to('.fl-stats-bg', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.fl-stats-sec',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    gsap.fromTo(
      '.fl-center-fill',
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.fl-timeline',
          start: 'top 75%',
          end: 'bottom 80%',
          scrub: true,
        },
      },
    )

    gsap.utils.toArray('.fl-alt-row').forEach((row) => {
      const img = row.querySelector('.fl-clip-img')
      gsap.fromTo(
        row,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 82%' },
        },
      )
      if (img) {
        gsap.fromTo(
          img,
          { clipPath: 'inset(12% 0% 12% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 82%' },
          },
        )
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollToFloor = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <InnerLayout
      ctaTitle={floorsPage.cta.prompt}
      ctaBody="Walk through the spaces in person and see which level fits your team."
      ctaPrimaryLabel="Enquire Now"
      ctaSecondaryLabel={floorsPage.cta.button}
      onNavigateHash={onNavigateHash}
      onNavigatePage={onNavigatePage}
    >
      <div ref={root}>
        {/* 1. FULL-SCREEN HERO (#1) */}
        <InnerHero
          breadcrumb="Floors & Spaces"
          eyebrow={floorsPage.eyebrow}
          title={floorsPage.headline}
          subtitle={floorsPage.intro}
          bgImage="/images/why-floors.jpg"
          onHomeClick={() => onNavigatePage?.('/')}
        >
          <div className="flex flex-wrap gap-2">
            {floorsPage.floors.map((floor, i) => (
              <button
                key={floor.level}
                type="button"
                onClick={() => scrollToFloor(`floor-item-${i}`)}
                className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/80 backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-black"
              >
                {String(i).padStart(2, '0')} · {floor.level}
              </button>
            ))}
          </div>
        </InnerHero>

        {/* 2. PARALLAX STATS STRIP (#8) — No cards */}
        <section className="fl-stats-sec relative overflow-hidden border-t border-white/10 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/images/why-floors.jpg"
              alt=""
              className="fl-stats-bg h-[125%] w-full object-cover opacity-20 grayscale"
            />
            <div className="absolute inset-0 bg-black/75" />
          </div>

          <div className="relative z-10 px-5 sm:px-10 lg:px-16">
            <div className="grid gap-10 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="pt-6 sm:pt-0 sm:pr-8">
                <p className="label-tag text-[#a1a1aa]">Total Levels</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={10} />
                </p>
                <p className="mt-2 text-sm text-white/55">Ground to Rooftop</p>
              </div>
              <div className="pt-6 sm:px-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">Floors 01 &amp; 02 Desks</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={160} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-white/55">Flexible Workstations</p>
              </div>
              <div className="pt-6 sm:pl-8 sm:pt-0">
                <p className="label-tag text-[#a1a1aa]">Co-working Capacity</p>
                <p className="mt-3 font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp end={320} suffix="+" />
                </p>
                <p className="mt-2 text-sm text-white/55">Seats Across Levels</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CENTER-LINE ALTERNATING VERTICAL TIMELINE (#7) */}
        <section className="border-t border-white/10 py-20 sm:py-28">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="fl-timeline relative space-y-24 lg:space-y-32">
              {/* Center vertical spine on lg+ */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-px bg-white/15 lg:left-1/2 lg:-translate-x-1/2"
              />
              <div
                aria-hidden="true"
                className="fl-center-fill absolute top-0 bottom-0 left-0 w-px bg-white lg:left-1/2 lg:-translate-x-1/2"
              />

              {floorsPage.floors.map((floor, i) => {
                const isRight = i % 2 === 1
                return (
                  <article
                    id={`floor-item-${i}`}
                    key={floor.level}
                    className="fl-alt-row scroll-mt-24 relative grid gap-10 pl-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pl-0"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-4 -left-[6px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white bg-black lg:left-1/2 lg:-translate-x-1/2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className={isRight ? 'lg:order-2 lg:pl-8' : 'lg:pr-8'}>
                      <div className="fl-clip-img overflow-hidden border border-white/15">
                        <img
                          src={floor.image}
                          alt={floor.alt}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className={isRight ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tracking-widest text-white">
                          LEVEL {String(i).padStart(2, '0')}
                        </span>
                        <span className="h-px w-6 bg-white/25" />
                        <span className="label-tag text-[#a1a1aa]">{floor.level}</span>
                      </div>

                      <h2 className="text-xxl balance mt-4 text-white">{floor.title}</h2>
                      <p className="pretty mt-4 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                        {floor.description}
                      </p>

                      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5">
                        {floor.facilities.map((facility) => (
                          <li key={facility} className="flex items-center gap-2 text-sm text-white/85">
                            <span className="h-1 w-1 rounded-full bg-white/70" aria-hidden="true" />
                            <span>{facility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. EDITORIAL QUOTE STATEMENT (#13) */}
        <section className="border-t border-white/10 bg-[#0a0a0a] py-24 text-center sm:py-32">
          <div className="mx-auto max-w-4xl px-5 sm:px-10">
            <p className="label-tag text-white/40">RAC Tower · Calicut</p>
            <blockquote className="text-editorial mt-6 text-white sm:text-5xl">
              &ldquo;{ui.immersive.closingLine}&rdquo;
            </blockquote>
          </div>
        </section>
      </div>
    </InnerLayout>
  )
}
