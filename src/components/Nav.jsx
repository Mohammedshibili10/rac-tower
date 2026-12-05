import { useEffect, useState } from 'react'
import { nav, hero, ui } from '../data/content'
import { scrollToHash } from '../lib/smoothScroll'

/**
 * Top navigation bar: desktop inline links + primary CTA, with a full-black
 * mobile drawer toggled from the right on smaller viewports.
 */
export default function Nav({ currentPage = 'home', onNavigatePage, onNavigateHash }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (item) => (e) => {
    e.preventDefault()
    setOpen(false)
    if (typeof item === 'string') {
      if (item === '#top') {
        if (currentPage !== 'home' && onNavigatePage) {
          onNavigatePage('/')
        } else {
          scrollToHash('#top')
        }
        return
      }
      if (onNavigateHash) onNavigateHash(item)
      else scrollToHash(item)
      return
    }
    if (item.isPage && onNavigatePage) {
      onNavigatePage(item.href)
      return
    }
    if (onNavigateHash) onNavigateHash(item.href)
    else scrollToHash(item.href)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-colors duration-300 sm:px-8 lg:px-12 ${scrolled || open
          ? 'border-b border-white/10 bg-black/80 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/70 to-transparent'
          }`}
      >
        <a
          href="#top"
          onClick={go('#top')}
          className="shrink-0"
          aria-label={hero.headline}
        >
          <img src="/assets/rac-logo-white.svg" alt="" aria-hidden="true" className="h-5 w-auto sm:h-6" />
        </a>

        <nav aria-label={hero.headline} className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const isActive =
              item.isPage &&
              ((item.href === '/about' && currentPage === 'about') ||
                (item.href === '/floors' && currentPage === 'floors') ||
                (item.href === '/facilities' && currentPage === 'facilities') ||
                (item.href === '/startup' && currentPage === 'startup') ||
                (item.href === '/gallery' && currentPage === 'gallery') ||
                (item.href === '/contact' && currentPage === 'contact'))
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={go(item)}
                className={`label-tag whitespace-nowrap transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="label-tag flex items-center gap-3 text-white/80 transition-colors hover:text-white lg:hidden"
          >
            {open ? ui.menuClose : ui.menuOpen}
            <span className="relative block h-2.5 w-4">
              <span className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${open ? 'top-1.25 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${open ? 'top-1.25 -rotate-45' : 'top-2.5'}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-black px-6 transition-opacity duration-500 sm:px-12 lg:px-20 ${open ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
      >
        <nav aria-label={hero.headline}>
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-white/10">
                <a
                  href={item.href}
                  onClick={go(item)}
                  style={{ transitionDelay: open ? `${90 + i * 70}ms` : '0ms' }}
                  className={`text-xxl font-display block py-4 text-white/85 transition-all duration-500 hover:text-white sm:py-6 ${open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
