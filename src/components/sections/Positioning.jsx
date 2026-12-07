import { useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsapContext } from '../../lib/useGsap'
import { scrollToHash } from '../../lib/smoothScroll'
import { positioning } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

/**
 * WHAT RAC TOWER IS (AND ISN'T) — Sticky-counter scroll-synced comparison:
 * Left column stays pinned with the headline, giant gradient step number
 * (01–07), and progress bar; right column scrolls through dark rounded
 * cards that illuminate as they enter center focus.
 */
export default function Positioning({ onSeeFloors }) {
  const [active, setActive] = useState(0)

  const root = useGsapContext(() => {
    gsap.utils.toArray('.pos-step-card').forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const total = positioning.rows.length
  const progress = ((active + 1) / total) * 100

  return (
    <section id="positioning" ref={root} className="relative bg-black py-16 text-white sm:py-24 lg:py-28">
      <div className="px-5 sm:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT COLUMN — STICKY HEADLINE + GIANT COUNTER + PROGRESS BAR */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
              <p className="label-tag text-white/55">{positioning.title}</p>
            </div>

            <h2 className="mt-5 font-display text-4xl leading-[1.04] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {positioning.isLabel},
              <br />
              <span className="text-white/45">and what it isn&apos;t.</span>
            </h2>

            {/* Giant gradient number */}
            <div className="mt-10 sm:mt-14">
              <div
                key={active}
                className="font-display text-[5.5rem] leading-none font-bold tracking-tighter select-none sm:text-[9.5rem] lg:text-[11.5rem]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.06) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'posNumIn 0.35s ease-out',
                }}
              >
                {String(active + 1).padStart(2, '0')}
              </div>

              {/* Progress bar */}
              <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-white/15 sm:mt-7 sm:w-64">
                <div
                  className="h-full rounded-full bg-white transition-all duration-400 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — SCROLL-SYNCED CARDS */}
          <div className="space-y-6 lg:col-span-7">
            {positioning.rows.map((row, i) => {
              const isActive = i === active
              return (
                <article
                  key={row.is}
                  onClick={() => setActive(i)}
                  className={`pos-step-card cursor-pointer rounded-2xl border p-6 transition-all duration-500 sm:p-10 lg:p-12 ${isActive
                    ? 'border-white/25 bg-white/[0.04] opacity-100 shadow-[0_0_40px_rgba(255,255,255,0.03)]'
                    : 'border-white/10 bg-white/[0.015] opacity-40 hover:opacity-70'
                    }`}
                >
                  <p className="label-tag text-white/45">
                    {String(i + 1).padStart(2, '0')} · {positioning.isLabel}
                  </p>

                  <h3 className="mt-4 font-display text-2xl leading-snug font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {row.is}
                  </h3>

                    {row.isNot && (
                      <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm leading-relaxed text-white/55 sm:mt-5 sm:text-lg">
                        <span className="label-tag text-white/35">{positioning.isNotLabel}:</span>
                        <span className="line-through decoration-white/35">{row.isNot}</span>
                      </p>
                    )}
                </article>
              )
            })}
          </div>
        </div>

          {/* FLOOR PROMPT CALLOUT */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/12 bg-white/[0.02] p-6 sm:mt-14 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-xl-display font-medium text-white">{positioning.floorPrompt.question}</h3>
              <p className="mt-1.5 text-sm text-white/55 sm:text-base">{positioning.floorPrompt.subtitle}</p>
            </div>
            <a
              href="#floors"
              onClick={(e) => {
                e.preventDefault()
                if (onSeeFloors) onSeeFloors()
                else scrollToHash('#floors')
              }}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
            >
              {positioning.floorPrompt.cta}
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

      <style>{`
        @keyframes posNumIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
            </section >
            )
}
