import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'

/**
 * Full-width Inner Page Hero with:
 * - Page-specific background image + 75% dark gradient overlay + parallax
 * - Thin animated light lines / floating particles
 * - Animated breadcrumb (Home / Page)
 * - Word-reveal headline animation
 * - Subtle scroll-down indicator
 */
export default function InnerHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  bgImage = '/assets/tower-night.jpg',
  onHomeClick,
  children,
}) {
  const root = useGsapContext(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('.ih-crumb', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 })
      .fromTo(
        '.ih-word',
        { yPercent: 110 },
        { yPercent: 0, stagger: 0.06, duration: 0.9, ease: 'power4.out' },
        '-=0.3',
      )
      .fromTo('.ih-fade', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7 }, '-=0.4')

    gsap.to('.ih-bg-img', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      ref={root}
      className="relative flex min-h-[75svh] items-end overflow-hidden pt-28 pb-12 sm:min-h-[82svh] sm:pt-40 sm:pb-20 lg:pb-24"
    >
      {/* Background image with subtle dark gradient & parallax */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={bgImage}
          alt=""
          className="ih-bg-img h-[115%] w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/35 to-black" />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/25 to-black/40" />
        <div className="grain absolute inset-0" />
      </div>

      {/* Thin animated light lines & particles */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <div className="absolute top-0 left-1/4 h-full w-px bg-linear-to-b from-transparent via-white/10 to-transparent" />
        <div className="absolute top-0 right-1/3 h-full w-px bg-linear-to-b from-transparent via-white/8 to-transparent" />
        {[
          [18, 28],
          [72, 22],
          [84, 58],
          [32, 68],
        ].map(([x, y], i) => (
          <span
            key={i}
            className="absolute h-1 w-1 animate-pulse rounded-full bg-white/40"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.6}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16">
        {/* Animated Breadcrumb */}
        <nav aria-label="Breadcrumb" className="ih-crumb mb-6 flex items-center gap-2 text-xs text-white/50">
          <a
            href="/"
            onClick={(e) => {
              if (onHomeClick) {
                e.preventDefault()
                onHomeClick()
              }
            }}
            className="label-tag transition-colors hover:text-white"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="label-tag text-white/85">{breadcrumb}</span>
        </nav>

        {eyebrow && <p className="ih-fade label-tag text-white/60">{eyebrow}</p>}

        {/* Word-reveal headline */}
        <h1 className="text-inner-hero balance mt-4 max-w-4xl text-white">
          {title.split(' ').map((word, i) => (
            <span key={i} className="split-mask mr-[0.18em] last:mr-0">
              <span className="ih-word block">{word}</span>
            </span>
          ))}
        </h1>

        {subtitle && (
          <p className="ih-fade pretty mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:mt-7 sm:text-lg lg:text-xl">
            {subtitle}
          </p>
        )}

        {children && <div className="ih-fade mt-10">{children}</div>}
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <div
        aria-hidden="true"
        className="ih-fade pointer-events-none absolute right-6 bottom-6 z-10 hidden items-center gap-2 sm:right-10 sm:flex"
      >
        <span className="label-tag text-white/40">Scroll</span>
        <span className="flex h-8 w-4.5 items-start justify-center rounded-full border border-white/25 p-1">
          <span className="h-1.5 w-px animate-bounce bg-white/70" />
        </span>
      </div>
    </section>
  )
}
