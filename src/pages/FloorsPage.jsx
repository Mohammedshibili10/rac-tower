import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { floorsPage, contact, footer, hero } from '../data/content'

/**
 * Page 3 — Floors & Spaces (/floors).
 * Walks through each floor of RAC Tower with its image, title, short
 * description, and facilities list.
 */
export default function FloorsPage({ onNavigateHash }) {
  const root = useGsapContext(() => {
    gsap.fromTo(
      '.floors-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
      },
    )

    gsap.utils.toArray('.floor-row').forEach((row) => {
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
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} className="bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28">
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
            <p className="floors-reveal label-tag text-white/55">{floorsPage.eyebrow}</p>
            <h1 className="floors-reveal text-hero mt-5 text-white">{floorsPage.headline}</h1>
            <p className="floors-reveal pretty mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {floorsPage.intro}
            </p>
          </div>
        </div>
      </section>

      {/* FLOOR-BY-FLOOR WALKTHROUGH */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="divide-y divide-white/10 px-5 sm:px-10 lg:px-16">
          {floorsPage.floors.map((floor, i) => {
            const isReversed = i % 2 === 1
            return (
              <article
                key={floor.level}
                className="floor-row grid gap-10 py-16 first:pt-4 last:pb-4 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
                    <img
                      src={floor.image}
                      alt={floor.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-white/90">
                      {floor.level}
                    </span>
                    <span className="label-tag text-white/40">{floor.tag}</span>
                  </div>

                  <h2 className="text-xxl balance mt-5 text-white">{floor.title}</h2>
                  <p className="pretty mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                    {floor.description}
                  </p>

                  <ul className="mt-8 grid gap-x-6 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                    {floor.facilities.map((facility) => (
                      <li
                        key={facility}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/75" aria-hidden="true" />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/12 bg-white/[0.02] p-8 sm:flex-row sm:items-center sm:p-12 lg:p-16">
            <h2 className="text-xxl balance text-white">{floorsPage.cta.prompt}</h2>
            <button
              type="button"
              onClick={() => onNavigateHash('#waitlist')}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
            >
              {floorsPage.cta.button}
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
