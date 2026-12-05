import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { scrollToHash } from '../../lib/smoothScroll'
import { gallery } from '../../data/content'

/**
 * Gallery — Sticky-stacking photo showcase of RAC Tower spaces with
 * architectural captions and a Schedule a Visit callout.
 */
export default function Gallery() {
  const root = useGsapContext(() => {
    gsap.utils.toArray('.stack-panel').forEach((panel, i) => {
      gsap.fromTo(
        panel.querySelectorAll('.stack-reveal'),
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 55%' },
        },
      )

      if (i < gallery.items.length - 1) {
        gsap.fromTo(
          panel.querySelector('.stack-image'),
          { scale: 1 },
          {
            scale: 0.92,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              start: 'top top',
              endTrigger: `.stack-panel-${i + 1}`,
              end: 'top top',
              scrub: true,
            },
          },
        )
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section id="gallery" ref={root} className="relative bg-black text-white">
      <div className="px-5 pt-24 pb-12 sm:px-10 sm:pt-32 lg:px-16 lg:pt-40">
        <p className="label-tag text-white/45">{gallery.eyebrow}</p>
        <h2 className="text-xxl balance mt-5 max-w-3xl text-white">{gallery.title}</h2>
        <p className="pretty mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
          {gallery.intro}
        </p>
      </div>

      <div>
        {gallery.items.map((item, i) => (
          <div
            key={item.label}
            className={`stack-panel stack-panel-${i} sticky top-0 flex h-svh items-end overflow-hidden bg-black`}
          >
            <div className="stack-image absolute inset-0 overflow-hidden" aria-hidden="true">
              <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-black/30" />
            </div>

            <div className="relative z-10 w-full px-5 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
              <p className="stack-reveal label-tag text-white/60">
                {String(i + 1).padStart(2, '0')} — {item.label}
              </p>
              <h3 className="stack-reveal text-xxl balance mt-4 max-w-3xl text-white">
                {item.caption}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-black px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/12 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-8">
          <h3 className="text-xl-display font-medium text-white">{gallery.prompt}</h3>
          <a
            href="#waitlist"
            onClick={(e) => {
              e.preventDefault()
              scrollToHash('#waitlist')
            }}
            className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
          >
            {gallery.cta}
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
    </section>
  )
}
