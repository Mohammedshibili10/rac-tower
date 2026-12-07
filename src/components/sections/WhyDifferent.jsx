import { useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { whyDifferent } from '../../data/content'

const PILLAR_IMAGES = [
  { src: '/images/work-open-plan.jpg', alt: 'Professionally managed workspace floor' },
  { src: '/images/create-video.jpg', alt: 'Studios, labs, and multi-purpose spaces' },
  { src: '/images/work-coworking.webp', alt: 'Open workspace welcoming businesses beyond RAC' },
  { src: '/images/startup-founders.jpg', alt: 'Founders in the RAC Startup Program' },
  { src: '/images/work-boardroom.jpg', alt: 'Executive operating base at RAC Tower' },
]

/**
 * Why Is RAC Tower Different — Interactive Split Showcase with a sticky
 * visual preview on the left and 5 rule-divided editorial rows on the right.
 */
export default function WhyDifferent() {
  const [active, setActive] = useState(0)

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.diff-reveal',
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

  const currentImg = PILLAR_IMAGES[active] ?? PILLAR_IMAGES[0]

  return (
    <section id="why" ref={root} className="relative bg-black py-24 text-white sm:py-32 lg:py-40">
      <div className="px-5 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* LEFT — STICKY HEADLINE + LIVE VISUAL PREVIEW */}
          <div className="diff-reveal lg:sticky lg:top-28 lg:col-span-5">
            <p className="label-tag text-white/45">{whyDifferent.eyebrow}</p>
            <h2 className="text-xxl balance mt-4 text-white">{whyDifferent.title}</h2>

            <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
              <img
                key={currentImg.src}
                src={currentImg.src}
                alt={currentImg.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                <span className="font-mono text-xs text-white/75">
                  {String(active + 1).padStart(2, '0')} / {String(whyDifferent.items.length).padStart(2, '0')}
                </span>
                <span className="text-xs font-medium text-white/90">
                  {whyDifferent.items[active]?.term}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT — 5 RULE-DIVIDED INTERACTIVE ROWS */}
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
            {whyDifferent.items.map((item, i) => {
              const isActive = active === i
              return (
                <button
                  key={item.term}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`diff-reveal group flex w-full items-start gap-5 py-7 text-left transition-all duration-300 sm:gap-7 sm:py-8 ${
                    isActive ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <span
                    className={`mt-1.5 font-mono text-xs transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/40'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1">
                    <h3
                      className={`font-display text-2xl font-semibold tracking-tight transition-transform duration-300 sm:text-3xl ${
                        isActive ? 'translate-x-1.5 text-white' : 'text-white/85 group-hover:translate-x-1'
                      }`}
                    >
                      {item.term}
                    </h3>
                    <p className="pretty mt-2.5 text-sm leading-relaxed text-white/60 sm:text-base">
                      {item.detail}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-2 h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                      isActive ? 'scale-100 bg-white' : 'scale-75 bg-white/20'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
