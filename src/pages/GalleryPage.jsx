import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { gallery } from '../data/content'
import InnerLayout from '../components/InnerLayout'
import InnerHero from '../components/InnerHero'

/**
 * Page 6 — Gallery (/gallery).
 * Rotates through 3 distinct layouts:
 * 1. InnerHero (#1)
 * 2. Floating-Image Collage (#12)
 * 3. Filterable Image Mosaic / Masonry Gallery (#10) with Lightbox
 */
export default function GalleryPage({ onNavigateHash, onNavigatePage }) {
  const [selected, setSelected] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const categories = ['All', ...gallery.items.map((item) => item.label)]
  const visibleItems =
    selected === 'All'
      ? gallery.items
      : gallery.items.filter((item) => item.label === selected)

  const root = useGsapContext(() => {
    gsap.to('.gal-col-a', {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: '.gal-collage', start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.to('.gal-col-b', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.gal-collage', start: 'top bottom', end: 'bottom top', scrub: true },
    })

    gsap.utils.toArray('.gal-tile').forEach((tile) => {
      gsap.fromTo(
        tile,
        { clipPath: 'inset(10% 0% 10% 0%)', autoAlpha: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          autoAlpha: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: tile, start: 'top 85%' },
        },
      )
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      else if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % visibleItems.length)
      else if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, visibleItems.length])

  return (
    <InnerLayout
      ctaTitle={gallery.prompt}
      ctaBody="Schedule a walkthrough to experience every studio, lab, and workspace in person."
      ctaPrimaryLabel="Enquire Now"
      ctaSecondaryLabel={gallery.cta}
      onNavigateHash={onNavigateHash}
      onNavigatePage={onNavigatePage}
    >
      <div ref={root}>
        {/* 1. FULL-SCREEN HERO (#1) */}
        <InnerHero
          breadcrumb="Gallery"
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          subtitle={gallery.intro}
          bgImage="/images/create-branding-studio.webp"
          onHomeClick={() => onNavigatePage?.('/')}
        />

        {/* 2. FLOATING-IMAGE COLLAGE (#12) */}
        <section className="gal-collage relative overflow-hidden border-t border-white/10 bg-[#0a0a0a] py-24 sm:py-32">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="label-tag text-[#a1a1aa]">07 Spaces · Calicut</p>
                <h2 className="text-xxl balance mt-4 text-white">
                  Architecture Built for Real Business.
                </h2>
                <p className="pretty mt-5 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                  From the welcoming ground floor cafe to the rooftop restaurant, explore the spaces that shape daily work inside RAC Tower.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                <div className="gal-col-a space-y-4">
                  <img
                    src="/assets/tower-night.jpg"
                    alt="RAC Tower exterior"
                    loading="lazy"
                    className="aspect-[4/5] w-full border border-white/12 object-cover"
                  />
                </div>
                <div className="gal-col-b space-y-4 pt-10">
                  <img
                    src="/images/work-coworking.webp"
                    alt="Workstations"
                    loading="lazy"
                    className="aspect-square w-full border border-white/12 object-cover"
                  />
                  <img
                    src="/images/recharge-restaurant.jpg"
                    alt="Rooftop dining"
                    loading="lazy"
                    className="aspect-[16/10] w-full border border-white/12 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. IMAGE MOSAIC / MASONRY GALLERY (#10) + LIGHTBOX */}
        <section className="border-t border-white/10 py-16 sm:py-24">
          <div className="px-5 sm:px-10 lg:px-16">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${selected === cat
                    ? 'bg-white text-black'
                    : 'border border-white/20 text-white/65 hover:border-white/45 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-12">
              {visibleItems.map((item, i) => {
                const spanClass =
                  selected !== 'All'
                    ? 'md:col-span-12'
                    : i === 0
                      ? 'md:col-span-8'
                      : i === 1
                        ? 'md:col-span-4'
                        : i === 2 || i === 3
                          ? 'md:col-span-6'
                          : 'md:col-span-4'
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setLightboxIdx(i)}
                    className={`gal-tile group relative overflow-hidden border border-white/12 bg-[#111111] text-left ${spanClass}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full min-h-[280px] max-h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="label-tag text-white/60">{item.label}</span>
                      <p className="mt-1.5 font-display text-lg font-medium text-white sm:text-xl">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Fullscreen Lightbox */}
        {lightboxIdx !== null && visibleItems[lightboxIdx] && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-10"
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative w-full max-w-5xl overflow-hidden border border-white/15 bg-[#111111]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={visibleItems[lightboxIdx].src}
                alt={visibleItems[lightboxIdx].alt}
                className="max-h-[72vh] w-full object-cover"
              />
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <span className="label-tag text-[#a1a1aa]">{visibleItems[lightboxIdx].label}</span>
                  <p className="mt-1 text-lg font-medium text-white">
                    {visibleItems[lightboxIdx].caption}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length)
                    }
                    className="rounded-full border border-white/25 px-4 py-2 text-xs text-white hover:bg-white/10"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % visibleItems.length)}
                    className="rounded-full border border-white/25 px-4 py-2 text-xs text-white hover:bg-white/10"
                  >
                    Next →
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    className="rounded-full bg-white px-4 py-2 text-xs font-medium text-black"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </InnerLayout>
  )
}
