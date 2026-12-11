import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/sections/Hero'
import Introduction from './components/sections/Introduction'
import WhyDifferent from './components/sections/WhyDifferent'
import Positioning from './components/sections/Positioning'
import Features from './components/sections/Features'
import ImmersiveSection from './components/sections/ImmersiveSection'
import Gallery from './components/sections/Gallery'
import Statement from './components/sections/Statement'
import FinalCTA from './components/sections/FinalCTA'
import { initSmoothScroll, scrollToHash } from './lib/smoothScroll'
import { ui } from './data/content'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const FloorsPage = lazy(() => import('./pages/FloorsPage'))
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage'))
const StartupPage = lazy(() => import('./pages/StartupPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

function getPageFromPath() {
  if (typeof window === 'undefined') return 'home'
  const clean = window.location.pathname.replace(/\/+$/, '')
  if (clean === '/about') return 'about'
  if (clean === '/floors') return 'floors'
  if (clean === '/facilities') return 'facilities'
  if (clean === '/startup') return 'startup'
  if (clean === '/gallery') return 'gallery'
  if (clean === '/contact') return 'contact'
  return 'home'
}

export default function App() {
  const [page, setPage] = useState(getPageFromPath)

  useEffect(() => {
    initSmoothScroll()
    const onPopState = () => setPage(getPageFromPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateToPage = useCallback((path) => {
    const targetPage =
      path === '/about'
        ? 'about'
        : path === '/floors'
          ? 'floors'
          : path === '/facilities'
            ? 'facilities'
            : path === '/startup'
              ? 'startup'
              : path === '/gallery'
                ? 'gallery'
                : path === '/contact'
                  ? 'contact'
                  : 'home'
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setPage(targetPage)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const navigateToHash = useCallback(
    (hash) => {
      if (page !== 'home') {
        window.history.pushState({}, '', `/${hash}`)
        setPage('home')
        requestAnimationFrame(() => {
          setTimeout(() => scrollToHash(hash), 80)
        })
      } else {
        scrollToHash(hash)
      }
    },
    [page],
  )

  return (
    <>
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-black"
      >
        {ui.skipLink}
      </a>

      <Nav
        currentPage={page}
        onNavigatePage={navigateToPage}
        onNavigateHash={navigateToHash}
      />

      <main>
        {page !== 'home' ? (
          <Suspense fallback={<div className="min-h-svh bg-black" />}>
            {page === 'about' ? (
              <AboutPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            ) : page === 'floors' ? (
              <FloorsPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            ) : page === 'facilities' ? (
              <FacilitiesPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            ) : page === 'startup' ? (
              <StartupPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            ) : page === 'gallery' ? (
              <GalleryPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            ) : (
              <ContactPage onNavigateHash={navigateToHash} onNavigatePage={navigateToPage} />
            )}
          </Suspense>
        ) : (
          <>
            <Hero />
            <Introduction />
            <WhyDifferent />
            <Positioning onSeeFloors={() => navigateToPage('/floors')} />
            <Features />
            <ImmersiveSection />
            <Gallery />
            <Statement />
            <FinalCTA />
          </>
        )}
      </main>
    </>
  )
}
