import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { whyDifferent } from '../../data/content'

/**
 * Why Is RAC Tower Different — 5 editorial pillars explaining what sets the
 * tower apart from a standard office or co-working setup.
 */
export default function WhyDifferent() {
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

  return (
    <section id="why" ref={root} className="relative bg-black py-24 text-white sm:py-32 lg:py-40">
      <div className="px-5 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <p className="diff-reveal label-tag text-white/45">{whyDifferent.eyebrow}</p>
          <h2 className="diff-reveal text-xxl balance mt-5 text-white">{whyDifferent.title}</h2>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {whyDifferent.items.map((item, i) => (
            <div
              key={item.term}
              className="diff-reveal flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.02] p-6 transition-colors duration-400 hover:border-white/25 sm:p-7"
            >
              <div>
                <p className="label-tag text-white/35">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="text-xl-display balance mt-4 font-medium text-white">{item.term}</h3>
              </div>
              <p className="pretty mt-4 text-sm leading-relaxed text-white/60 sm:text-base">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
