import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { scrollToHash } from '../../lib/smoothScroll'
import { findUs } from '../../data/content'

/**
 * FIND US — Location & Directions section for RAC Tower in Calicut, Kerala.
 */
export default function FindUs() {
  const root = useGsapContext(() => {
    gsap.fromTo(
      '.findus-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section id="find-us" ref={root} className="relative bg-black py-24 text-white sm:py-32 lg:py-40">
      <div className="px-5 sm:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="findus-reveal label-tag text-white/45">{findUs.eyebrow}</p>
            <h2 className="findus-reveal text-xxl balance mt-5 text-white">{findUs.title}</h2>
            <p className="findus-reveal pretty mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {findUs.body}
            </p>
            <p className="findus-reveal pretty mt-4 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
              {findUs.secondaryBody}
            </p>

            <div className="findus-reveal mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={findUs.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
              >
                {findUs.directionsCta}
                <ArrowIcon />
              </a>
              <a
                href="#waitlist"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToHash('#waitlist')
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-400 hover:border-white hover:bg-white/10"
              >
                {findUs.visitCta}
                <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="findus-reveal lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="label-tag text-white/50">{findUs.mapLabel}</span>
                <span className="text-xs text-white/40">Calicut, Kerala</span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-neutral-950">
                <iframe
                  title="RAC Tower — Calicut, Kerala"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.7300%2C11.2100%2C75.8300%2C11.3000&layer=mapnik&marker=11.2588%2C75.7804"
                  loading="lazy"
                  className="h-full w-full border-0 opacity-85 grayscale invert contrast-90"
                />
              </div>
            </div>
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
