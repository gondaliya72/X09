import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import EditorialManifesto from './components/EditorialManifesto'
import FeaturedCases from './components/FeaturedCases'
import ScrollProgressBar from './components/ScrollProgressBar'
import OperationDossierPage from './components/OperationDossierPage'
import MenuOverlay from './components/MenuOverlay'
import CategoryArchive from './components/CategoryArchive'
import Snowfall from './components/Snowfall'
import FilmGrain from './components/FilmGrain'
import ShutterTransition from './components/ShutterTransition'
import InitialShutterReveal from './components/InitialShutterReveal'
import { archiveCases } from './data/stories'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const lenisRef = useRef(null)
  const navTimersRef = useRef([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [shutterPhase, setShutterPhase] = useState('idle')
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      navTimersRef.current.forEach(clearTimeout)
    }
  }, [])

  const applyRouteChange = useCallback((nextPath) => {
    if (lenisRef.current) {
      lenisRef.current.start()
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setPathname(nextPath)
    window.scrollTo(0, 0)
  }, [])

  const navigate = useCallback(
    (nextPath) => {
      setMenuOpen(false)
      document.body.style.overflow = ''

      if (prefersReducedMotion || window.location.pathname === nextPath) {
        applyRouteChange(nextPath)
        return
      }

      navTimersRef.current.forEach(clearTimeout)
      navTimersRef.current = []

      setShutterPhase('entering')

      const t1 = setTimeout(() => {
        applyRouteChange(nextPath)
        setShutterPhase('exiting')
      }, 480)

      const t2 = setTimeout(() => {
        setShutterPhase('idle')
      }, 960)

      navTimersRef.current = [t1, t2]
    },
    [prefersReducedMotion, applyRouteChange]
  )

  const openMenu = useCallback(() => {
    setMenuOpen(true)
    document.body.style.overflow = 'hidden'
    lenisRef.current?.stop()
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
    lenisRef.current?.start()
  }, [])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', (e) => {
      ScrollTrigger.update()
      window.dispatchEvent(
        new CustomEvent('archive:lenis-velocity', {
          detail: { velocity: e.velocity },
        })
      )
    })

    const tick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const handleRefresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleRefresh)
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh)
    }

    return () => {
      window.removeEventListener('load', handleRefresh)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 80)
    return () => clearTimeout(timer)
  }, [pathname])

  const isDossierPage = pathname.startsWith('/case/')
  const isK72Page =
    isDossierPage ||
    pathname.startsWith('/category/operations') ||
    pathname.startsWith('/category/nations')

  const operationsCount = archiveCases.filter(
    (item) => item.category === 'operations'
  ).length
  const nationsCount = archiveCases.filter(
    (item) => item.category === 'nations'
  ).length

  const renderPage = () => {
    if (pathname.startsWith('/category/')) {
      const slug = pathname.replace('/category/', '').split('/')[0]
      return (
        <CategoryArchive
          slug={slug}
          onNavigate={navigate}
          onOpenMenu={openMenu}
        />
      )
    }

    if (pathname.startsWith('/case/')) {
      const slug = pathname.replace('/case/', '').split('/')[0]
      return (
        <OperationDossierPage
          slug={slug || 'neptune-spear'}
          operationsCount={operationsCount}
          nationsCount={nationsCount}
          onNavigate={navigate}
          onOpenMenu={openMenu}
          onBack={() => navigate('/')}
        />
      )
    }

    return (
      <div className="min-h-screen bg-[#0A0909] text-[#F5F2EE]">
        <Snowfall />
        <Navbar onOpenMenu={openMenu} />
        <main>
          <HeroSection />
          <EditorialManifesto onNavigate={navigate} />
          <FeaturedCases onNavigate={navigate} />
        </main>
      </div>
    )
  }

  return (
    <>
      <InitialShutterReveal />
      <FilmGrain />
      {!isK72Page && <ScrollProgressBar showReadout={false} />}
      {renderPage()}
      <MenuOverlay
        isOpen={menuOpen}
        onClose={closeMenu}
        onSelectCategory={navigate}
      />
      <ShutterTransition phase={shutterPhase} />
    </>
  )
}

export default App
