import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { scrollToHash } from '../../lib/smoothScroll'
import { startupTeaser } from '../../data/content'

/**
 * Startup Program Teaser — Replaces the detailed Process section on the Home Page
 * with a concise callout inviting founders to explore the RAC Startup Program.
 */
export default function StartupTeaser() {
  const root = useGsapContext(() => {
    gsap.fromTo(
      '.teaser-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section id="startup" ref={root} className="relative bg-black py-24 text-white sm:py-32">
      <div className="px-5 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-white/12 bg-white/[0.02] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-16">
          <div className="max-w-2xl">
            <p className="teaser-reveal label-tag text-white/45">{startupTeaser.eyebrow}</p>
            <h2 className="teaser-reveal text-xxl balance mt-4 text-white">{startupTeaser.title}</h2>
            <p className="teaser-reveal pretty mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
              {startupTeaser.body}
            </p>
          </div>

          <div className="teaser-reveal mt-8 shrink-0 lg:mt-0">
            <a
              href="#waitlist"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#waitlist')
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
            >
              {startupTeaser.cta}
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
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
