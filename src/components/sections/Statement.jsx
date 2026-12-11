import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { positioning } from '../../data/content'

const WORDS = positioning.closingLine.split(' ')

/**
 * SECTION 8 — Big Statement. Pins on screen while the user scrolls so every
 * word illuminates sequentially before advancing to the next section.
 */
export default function Statement() {
  const root = useGsapContext(() => {
    const words = root.current.querySelectorAll('.stmt-word')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: 'top top',
        end: '+=140%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.4,
      },
    })

    tl.fromTo(
      words,
      { opacity: 0.2 },
      { opacity: 1, stagger: 0.12, ease: 'none', duration: 0.6 },
    ).to({}, { duration: 0.4 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      ref={root}
      className="relative z-10 flex h-svh items-center justify-center overflow-hidden bg-black px-5 sm:px-10 lg:px-16"
    >
      <div className="relative z-10 w-full max-w-5xl">
        <p className="text-xxl balance text-center text-white">
          {WORDS.map((word, i) => (
            <span key={i} className="stmt-word inline-block mr-[0.26em] last:mr-0">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
