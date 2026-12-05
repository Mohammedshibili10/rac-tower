import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { aboutPage, contact, footer, hero } from '../data/content'
import WhyDifferent from '../components/sections/WhyDifferent'
import Positioning from '../components/sections/Positioning'

/**
 * Page 2 — About RAC Tower (/about).
 */
export default function AboutPage({ onNavigateHash }) {
  const root = useGsapContext(() => {
    gsap.fromTo(
      '.about-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
      },
    )

    gsap.fromTo(
      '.calicut-card',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.calicut-grid', start: 'top 80%' },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} className="bg-black text-white">
      {/* HERO / INTRO */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pt-48 lg:pb-32">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/assets/tower-night.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/80 to-black" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="about-reveal label-tag text-white/55">{aboutPage.eyebrow}</p>
            <h1 className="about-reveal text-hero mt-5 text-white">{aboutPage.headline}</h1>
            <p className="about-reveal pretty mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {aboutPage.intro}
            </p>
          </div>
        </div>
      </section>

      {/* WHAT IS RAC TOWER? */}
      <section className="border-t border-white/10 py-24 sm:py-32">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="label-tag text-white/45">{aboutPage.eyebrow}</p>
              <h2 className="text-xxl balance mt-4 text-white">{aboutPage.whatIsTitle}</h2>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="pretty text-lg leading-relaxed text-white/75 sm:text-xl">
                {aboutPage.whatIsBody}
              </p>
              <p className="pretty text-base leading-relaxed text-white/55 sm:text-lg">
                {aboutPage.whatIsSecondary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY IS RAC TOWER DIFFERENT */}
      <WhyDifferent />

      {/* WHAT RAC TOWER IS (AND ISN'T) + SEE ALL FLOORS */}
      <Positioning onSeeFloors={() => onNavigateHash('#floors')} />

      {/* WHY CALICUT? */}
      <section className="border-t border-white/10 py-24 sm:py-32 lg:py-40">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="label-tag text-white/45">{aboutPage.whyCalicut.eyebrow}</p>
            <h2 className="text-xxl balance mt-4 text-white">{aboutPage.whyCalicut.title}</h2>
            <p className="pretty mt-5 text-lg leading-relaxed text-white/65 sm:text-xl">
              {aboutPage.whyCalicut.subtitle}
            </p>
          </div>

          <div className="calicut-grid mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {aboutPage.whyCalicut.items.map((item, i) => (
              <div
                key={item.term}
                className="calicut-card flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.02] p-6 transition-colors duration-400 hover:border-white/25 sm:p-7"
              >
                <div>
                  <p className="label-tag text-white/35">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="text-xl-display balance mt-4 font-medium text-white">{item.term}</h3>
                </div>
                <p className="pretty mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIND YOUR PLACE AT RAC TOWER */}
      <section className="border-t border-white/10 py-24 sm:py-32">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-white/12 bg-white/[0.02] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-16">
            <div className="max-w-2xl">
              <h2 className="text-xxl balance text-white">{aboutPage.cta.title}</h2>
              <p className="pretty mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                {aboutPage.cta.body}
              </p>
              <p className="pretty mt-2 text-base leading-relaxed text-white/55 sm:text-lg">
                {aboutPage.cta.subBody}
              </p>
            </div>

            <div className="mt-8 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
              <button
                type="button"
                onClick={() => onNavigateHash('#waitlist')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
              >
                {aboutPage.cta.primaryCta}
                <ArrowIcon />
              </button>
              <button
                type="button"
                onClick={() => onNavigateHash('#waitlist')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-400 hover:border-white hover:bg-white/10"
              >
                {aboutPage.cta.secondaryCta}
                <ArrowIcon />
              </button>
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
