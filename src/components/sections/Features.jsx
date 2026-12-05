import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { facilities } from '../../data/content'
import { FacilityIcon, TERM_ICON } from '../../lib/facilityIcons'

const AUTO_ADVANCE_MS = 6000

/**
 * FACILITIES — Interactive Architectural Showcase + Bento Grid.
 * Left: Featured category photo with thumbnail switcher from `group.gallery`.
 * Right: Staggered Bento cards for every facility in the selected group.
 */
export default function Features() {
  const [active, setActive] = useState(0)
  const [previewIdx, setPreviewIdx] = useState(null)
  const [paused, setPaused] = useState(false)
  const group = facilities.groups[active]
  const animRoot = useRef(null)

  useEffect(() => {
    setPreviewIdx(null)
  }, [active])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setActive((i) => (i + 1) % facilities.groups.length)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(id)
  }, [paused])

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.fac-sec-head',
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

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fac-stage-img',
        { autoAlpha: 0, scale: 1.06 },
        { autoAlpha: 1, scale: 1, duration: 0.85, ease: 'power3.out' },
      )
      gsap.fromTo(
        '.fac-bento-card',
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.45, ease: 'power2.out' },
      )
    }, animRoot)
    return () => ctx.revert()
  }, [active])

  const mainImage =
    previewIdx !== null && group.gallery?.[previewIdx]
      ? group.gallery[previewIdx].src
      : group.image
  const mainAlt =
    previewIdx !== null && group.gallery?.[previewIdx]
      ? group.gallery[previewIdx].alt
      : group.alt

  return (
    <section
      id="facilities"
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-black py-24 text-white sm:py-32 lg:py-40"
    >
      <div className="px-5 sm:px-10 lg:px-16">
        {/* TOP HEADER + CATEGORY TABS */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="fac-sec-head label-tag text-white/45">{facilities.title}</p>
            <h2 className="fac-sec-head text-xxl balance mt-4 text-white">
              {group.name}
            </h2>
          </div>

          <div className="fac-sec-head flex flex-wrap gap-2">
            {facilities.groups.map((g, i) => {
              const isSelected = active === i
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 sm:text-sm ${
                    isSelected
                      ? 'bg-white text-black'
                      : 'border border-white/15 bg-white/[0.02] text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span className={`font-mono text-[11px] ${isSelected ? 'text-black/60' : 'text-white/40'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{g.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* MAIN 12-COLUMN SHOWCASE + BENTO GRID */}
        <div ref={animRoot} className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* LEFT — FEATURED VISUAL STAGE */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.02]">
              <img
                key={mainImage}
                src={mainImage}
                alt={mainAlt}
                className="fac-stage-img h-full min-h-[340px] w-full object-cover sm:min-h-[420px]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="font-mono text-xs tracking-widest text-white/60">
                  {String(active + 1).padStart(2, '0')} / {String(facilities.groups.length).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {group.name}
                </h3>
                <p className="pretty mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
                  {group.intro}
                </p>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {group.gallery && group.gallery.length > 0 && (
              <div className="grid grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewIdx(null)}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    previewIdx === null ? 'border-white opacity-100' : 'border-white/15 opacity-50 hover:opacity-85'
                  }`}
                >
                  <img src={group.image} alt={group.alt} className="aspect-[16/10] w-full object-cover" />
                </button>
                {group.gallery.map((thumb, idx) => (
                  <button
                    key={thumb.src + idx}
                    type="button"
                    onClick={() => setPreviewIdx(idx)}
                    className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                      previewIdx === idx ? 'border-white opacity-100' : 'border-white/15 opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img src={thumb.src} alt={thumb.alt} className="aspect-[16/10] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — BENTO FACILITY CARDS */}
          <div
            key={group.id + '-bento'}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {group.items.map((item) => (
              <div
                key={item.term}
                className="fac-bento-card group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-white/85 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <FacilityIcon name={TERM_ICON[item.term]} className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-6">
                  <h4 className="text-lg leading-snug font-semibold text-white">
                    {item.term.replace(/\.$/, '')}
                  </h4>
                  <p className="pretty mt-2 text-sm leading-relaxed text-white/55">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
