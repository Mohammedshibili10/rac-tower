import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../../lib/useGsap'
import { facilities } from '../../data/content'
import { FacilityIcon, TERM_ICON } from '../../lib/facilityIcons'

const ITEM_IMAGES = {
  // 01. Work Space
  '300+ Workstations': '/images/work-open-plan.jpg',
  'Private Offices': '/images/work-meeting.jpg',
  'Executive Workspaces': '/images/work-boardroom.jpg',
  'Meeting Rooms': '/images/work-discussion.jpg',
  'Conference Rooms': '/images/host-roundtable.jpg',
  'Discussion Areas': '/images/work-offices.jpg',

  // 02. Create
  'Podcast Studios': '/images/create-podcast.jpg',
  'Video Production Facilities': '/images/create-video.jpg',
  'Interview Spaces': '/images/create-studio.jpg',
  'Branding & Creative Facilities': '/images/create-branding-studio.webp',
  'Technology-Focused Workspaces': '/images/create-tech-lab.jpg',

  // 03. Meet & Host
  '100-Seater Convention Hall': '/images/host-convention.jpg',
  '40-Seater Round-Table Hall': '/images/host-roundtable.jpg',
  'Corporate Event Spaces': '/images/story-event-pitch.jpg',
  'Workshop Facilities': '/images/work-discussion.jpg',
  'Presentation Facilities': '/images/host-convention.jpg',
  'Leadership Discussion Spaces': '/images/work-boardroom.jpg',
  'Professional Gathering Areas': '/images/story-founders-team.jpg',

  // 04. Recharge & Connect
  Gym: '/images/recharge-gym.jpg',
  'Relaxation Pods': '/images/recharge-relaxation-pods.jpg',
  'Recreational Areas': '/images/recharge-recreation.jpg',
  'Gaming Zones': '/images/recharge-gaming.jpg',
  'Richersip Cafe': '/images/recharge-cafe.jpg',
  'Rooftop Restaurant': '/images/recharge-restaurant.jpg',
  'Informal Meeting Environments': '/images/work-discussion.jpg',
  'Hospitality Spaces': '/images/recharge-hospitality.jpg',
}

/**
 * FACILITIES — Category filter pills + image-backed facility cards with
 * zoom, lift, corner glow, and bottom sweep hover effects.
 */
export default function Features() {
  const [selected, setSelected] = useState('work')
  const gridRef = useRef(null)

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.fac-head-reveal',
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fac-item-card',
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.45, ease: 'power2.out' },
      )
    }, gridRef)
    return () => ctx.revert()
  }, [selected])

  const activeGroup = facilities.groups.find((g) => g.id === selected)
  const visibleItems =
    selected === 'all'
      ? facilities.groups.flatMap((g, gi) =>
        g.items.map((item) => ({ ...item, groupIdx: gi, fallbackImg: g.image })),
      )
      : (activeGroup?.items ?? []).map((item) => ({
        ...item,
        groupIdx: facilities.groups.findIndex((g) => g.id === selected),
        fallbackImg: activeGroup?.image,
      }))

  return (
    <section id="facilities" ref={root} className="relative border-t border-white/10 bg-black py-24 text-white sm:py-32 lg:py-40">
      <div className="px-5 sm:px-10 lg:px-16">
        {/* Header + Filter Bar */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="fac-head-reveal label-tag text-white/45">{facilities.title}</p>
            <h2 className="fac-head-reveal text-xxl balance mt-4 text-white">
              {selected === 'all' ? 'All Facilities' : activeGroup?.name}
            </h2>
            {selected !== 'all' && activeGroup?.intro && (
              <p className="fac-head-reveal pretty mt-4 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                {activeGroup.intro}
              </p>
            )}
          </div>

          <div className="fac-head-reveal flex flex-wrap gap-2">
            {facilities.groups.map((g, i) => {
              const isSelected = selected === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelected(g.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 sm:text-sm ${isSelected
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
            <button
              type="button"
              onClick={() => setSelected('all')}
              aria-pressed={selected === 'all'}
              className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 sm:text-sm ${selected === 'all'
                ? 'bg-white text-black'
                : 'border border-white/15 bg-white/[0.02] text-white/65 hover:border-white/35 hover:text-white'
                }`}
            >
              All
            </button>
          </div>
        </div>

        {/* Filtered Image-Backed Cards */}
        <div ref={gridRef} key={selected} className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const bgSrc = ITEM_IMAGES[item.term] ?? item.fallbackImg
            return (
              <article
                key={item.term}
                className="fac-item-card group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#0a0a0a] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/45 hover:shadow-[0_18px_48px_rgba(255,255,255,0.09)] sm:min-h-[300px] sm:p-7"
              >
                {/* Background image + bottom-only black gradient */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <img
                    src={bgSrc}
                    alt={item.term}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black via-black/85 to-transparent shadow-[inset_0_-90px_80px_-20px_rgba(0,0,0,0.95)]" />
                  <div
                    className="absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, transparent 70%)' }}
                  />
                </div>

                {/* Top Icon Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <FacilityIcon name={TERM_ICON[item.term]} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-white/40 transition-colors duration-300 group-hover:text-white/85">
                    {String(item.groupIdx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Bottom Title & Description */}
                <div className="relative z-10 mt-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                    {item.term.replace(/\.$/, '')}
                  </h3>
                  <p className="pretty mt-2 text-sm leading-relaxed text-white/90 transition-colors duration-300 group-hover:text-white">
                    {item.detail}
                  </p>
                </div>

                {/* Bottom sweep accent line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
