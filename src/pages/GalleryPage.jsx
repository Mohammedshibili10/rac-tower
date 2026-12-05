import { useState } from 'react'
import gsap from 'gsap'
import { useGsapContext } from '../lib/useGsap'
import { gallery, contact, footer, hero } from '../data/content'

/**
 * Page 6 — Gallery (/gallery).
 */
export default function GalleryPage({ onNavigateHash }) {
  const [selected, setSelected] = useState('All')

  const root = useGsapContext(() => {
    gsap.fromTo(
      '.gal-reveal',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const categories = ['All', ...gallery.items.map((item) => item.label)]
  const visibleItems =
    selected === 'All'
      ? gallery.items
      : gallery.items.filter((item) => item.label === selected)

  return (
    <div ref={root} className="bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20 lg:pt-48 lg:pb-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/assets/tower-night.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/80 to-black" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="gal-reveal label-tag text-white/55">{gallery.eyebrow}</p>
            <h1 className="gal-reveal text-hero mt-5 text-white">{gallery.title}</h1>
            <p className="gal-reveal pretty mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {gallery.intro}
            </p>
          </div>
        </div>
      </section>

      {/* FILTER BAR & GALLERY GRID */}
      <section className="border-t border-white/10 py-14 sm:py-20">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                  selected === cat
                    ? 'bg-white text-black'
                    : 'border border-white/20 text-white/65 hover:border-white/45 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-2">
            {visibleItems.map((item, i) => (
              <figure
                key={item.label}
                className={`group overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02] ${
                  selected === 'All' && i === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                      selected === 'All' && i === 0 ? 'aspect-[21/9]' : 'aspect-[16/10]'
                    }`}
                  />
                </div>
                <figcaption className="flex flex-col gap-2 p-6 sm:p-8">
                  <span className="label-tag text-white/45">{item.label}</span>
                  <p className="text-xl-display balance text-white">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/12 bg-white/[0.02] p-8 sm:flex-row sm:items-center sm:p-12 lg:p-16">
            <h2 className="text-xxl balance text-white">{gallery.prompt}</h2>
            <button
              type="button"
              onClick={() => onNavigateHash('#waitlist')}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform duration-400 hover:-translate-y-0.5"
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
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 pt-16 pb-10 sm:px-10 sm:pt-20 lg:px-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div>
            <img src="/assets/rac-logo-white.svg" alt="RAC" className="h-6 w-auto" />
            <p className="mt-4 text-xs tracking-widest text-white/35 lowercase">{footer.tagline}</p>
          </div>

          <address className="text-sm text-white/50 not-italic">
            <p className="label-tag text-white/35">{contact.note}</p>
            <p className="mt-4 max-w-xs">{contact.fullAddress}</p>
            <p className="mt-3">
              <a href={contact.phoneHref} className="transition-colors hover:text-white">
                {contact.phone}
              </a>
            </p>
            <p className="mt-1">
              <a href={contact.emailHref} className="transition-colors hover:text-white">
                {contact.email}
              </a>
            </p>
          </address>

          <div>
            <ul className="space-y-3 text-sm text-white/60">
              {contact.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-4">
          <p className="text-xs text-white/35">{hero.heroLine}</p>
        </div>
      </footer>
    </div>
  )
}
