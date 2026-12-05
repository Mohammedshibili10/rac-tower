import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { startupPage, contact, footer, hero } from '../data/content'

/**
 * Page 5 — RAC Startup Program (/startup).
 */
export default function StartupPage({ onNavigateHash }) {
  const root = useGsapContext(() => {
    gsap.fromTo(
      '.sp-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
      },
    )

    gsap.utils.toArray('.sp-section').forEach((sec) => {
      gsap.fromTo(
        sec.querySelectorAll('.sp-card'),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: sec, start: 'top 80%' },
        },
      )
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { whoCanApply, support, selection, cta } = startupPage

  return (
    <div ref={root} className="bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/images/startup-founders.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/80 to-black" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="sp-reveal label-tag text-white/55">{startupPage.eyebrow}</p>
            <h1 className="sp-reveal text-hero mt-5 text-white">{startupPage.headline}</h1>
            <p className="sp-reveal pretty mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {startupPage.intro}
            </p>
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}
      <section className="sp-section border-t border-white/10 py-24 sm:py-32">
        <div className="px-5 sm:px-10 lg:px-16">
          <p className="label-tag text-white/45">{whoCanApply.eyebrow}</p>
          <h2 className="text-xxl balance mt-4 text-white">{whoCanApply.title}</h2>

          <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3">
            {whoCanApply.items.map((item, i) => (
              <div
                key={item.title}
                className="sp-card flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.02] p-6 transition-colors duration-400 hover:border-white/25 sm:p-8"
              >
                <div>
                  <p className="label-tag text-white/35">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="text-xl-display balance mt-4 font-medium text-white">{item.title}</h3>
                </div>
                <p className="pretty mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT AND SERVICES */}
      <section className="sp-section border-t border-white/10 py-24 sm:py-32">
        <div className="px-5 sm:px-10 lg:px-16">
          <p className="label-tag text-white/45">{support.eyebrow}</p>
          <h2 className="text-xxl balance mt-4 text-white">{support.title}</h2>

          <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-2">
            {/* Dedicated Growth Manager */}
            <div className="sp-card rounded-2xl border border-white/12 bg-white/[0.02] p-7 sm:p-9">
              <p className="label-tag text-white/35">01</p>
              <h3 className="text-xl-display mt-4 font-medium text-white">
                {support.growthManager.title}
              </h3>
              <p className="mt-4 text-sm text-white/65 sm:text-base">{support.growthManager.lead}</p>
              <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                {support.growthManager.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-white/80 sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/75" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Founder Onboarding */}
            <div className="sp-card rounded-2xl border border-white/12 bg-white/[0.02] p-7 sm:p-9">
              <p className="label-tag text-white/35">02</p>
              <h3 className="text-xl-display mt-4 font-medium text-white">
                {support.onboarding.title}
              </h3>
              <p className="mt-4 text-sm text-white/65 sm:text-base">{support.onboarding.lead}</p>
              <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                {support.onboarding.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/75" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 12-Month Growth Roadmap */}
            <div className="sp-card rounded-2xl border border-white/12 bg-white/[0.02] p-7 sm:p-9">
              <p className="label-tag text-white/35">03</p>
              <h3 className="text-xl-display mt-4 font-medium text-white">{support.roadmap.title}</h3>
              <p className="pretty mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                {support.roadmap.detail}
              </p>
            </div>

            {/* A Peer Environment */}
            <div className="sp-card rounded-2xl border border-white/12 bg-white/[0.02] p-7 sm:p-9">
              <p className="label-tag text-white/35">04</p>
              <h3 className="text-xl-display mt-4 font-medium text-white">
                {support.peerEnvironment.title}
              </h3>
              <p className="pretty mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                {support.peerEnvironment.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTION PROCESS */}
      <section className="sp-section border-t border-white/10 py-24 sm:py-32">
        <div className="px-5 sm:px-10 lg:px-16">
          <p className="label-tag text-white/45">{selection.eyebrow}</p>
          <h2 className="text-xxl balance mt-4 text-white">{selection.title}</h2>

          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {selection.steps.map((step, i) => (
              <div
                key={step.title}
                className="sp-card flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.02] p-6 sm:p-7"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 font-mono text-xs text-white/80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl-display mt-5 font-medium text-white">{step.title}</h3>
                </div>
                <p className="pretty mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/12 bg-white/[0.02] p-8 sm:flex-row sm:items-center sm:p-12 lg:p-16">
            <h2 className="text-xxl balance text-white">{cta.prompt}</h2>
            <button
              type="button"
              onClick={() => onNavigateHash('#waitlist')}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
            >
              {cta.button}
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
            </button>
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
