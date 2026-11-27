import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import SeasonMessageSection from './components/SeasonMessageSection.jsx'
import CollectionIntroSection from './components/CollectionIntroSection.jsx'
import NewArrivalsOneSection from './components/NewArrivalsOneSection.jsx'
import NewArrivalsTwoSection from './components/NewArrivalsTwoSection.jsx'
import CollectionEditSection from './components/CollectionEditSection.jsx'
import CosStoriesSection from './components/CosStoriesSection.jsx'
import CosStoriesExpanded from './components/CosStoriesExpanded.jsx'
import DesignPhilosophySection from './components/DesignPhilosophySection.jsx'
import MaterialCraftSection from './components/MaterialCraftSection.jsx'
import FooterSection from './components/FooterSection.jsx'
import MobileQuickNav from './components/MobileQuickNav.jsx'
import { ConceptRoute } from './components/ConceptPages.jsx'
import './App.css'
import './concept-pages.css'
import './responsive.css'
import './editorial-motion.css'

const homePaths = new Set([
  '/',
  '/home/top',
  '/home/stories',
  '/home/design',
  '/home/materials',
  '/home/footer',
])

const storyTitles = {
  runway: 'RUNWAY',
  campaign: 'CAMPAIGN',
  lookbook: 'LOOKBOOK',
}

const isHomePath = (path) => homePaths.has(path)

const getHashPath = () => {
  const hashPath = window.location.hash.replace(/^#/, '').split('?')[0]
  return hashPath.startsWith('/') ? hashPath : '/'
}

const homeTargets = {
  top: '.home-canvas',
  stories: '.cos-stories-scroll',
  design: '.design-philosophy',
  materials: '.material-craft',
  footer: '.footer-section',
}

const getDocumentTitle = (path) => {
  if (isHomePath(path)) return 'COS KOREA | Website Redesign'
  if (path === '/collection') return 'New Collection | COS Korea Concept'
  if (/^\/collection\/product\/(0[1-9]|1[01])$/.test(path)) {
    return 'Collection Item | COS Korea Concept'
  }
  if (path.startsWith('/stories/')) {
    const storyTitle = storyTitles[path.split('/').at(-1)]
    return storyTitle
      ? `${storyTitle} | COS Korea Concept`
      : 'Page Not Found | COS Korea Concept'
  }
  if (path === '/design') return 'Design Philosophy | COS Korea Concept'
  if (path === '/materials' || /^\/materials\/0[1-3]$/.test(path)) {
    return 'Material & Craft | COS Korea Concept'
  }
  if (path === '/demo/newsletter') return 'Newsletter Demo | COS Korea Concept'
  if (path === '/demo/store') return 'Store Finder Demo | COS Korea Concept'
  return 'Page Not Found | COS Korea Concept'
}

function HomePage() {
  return (
    <div className="home-canvas">
      <HeroSection>
        <Header />
      </HeroSection>
      <MobileQuickNav />
      <SeasonMessageSection />
      <CollectionIntroSection />
      <NewArrivalsOneSection />
      <NewArrivalsTwoSection />
      <CollectionEditSection />
      <CosStoriesSection />
      <DesignPhilosophySection />
      <MaterialCraftSection />
      <FooterSection />
    </div>
  )
}

function App() {
  const [path, setPath] = useState(getHashPath)
  const currentPathRef = useRef(path)
  const previousPathRef = useRef(null)

  const isExpandedStoriesPreview =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get('preview') === 'cos-stories-expanded'

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    const handleHashChange = () => {
      const nextPath = getHashPath()
      const previousPath = currentPathRef.current

      if (isHomePath(previousPath) && !isHomePath(nextPath)) {
        window.sessionStorage.setItem('cos-home-scroll', String(window.scrollY))
      }

      previousPathRef.current = previousPath
      currentPathRef.current = nextPath
      setPath(nextPath)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  useLayoutEffect(() => {
    if (isExpandedStoriesPreview) return undefined

    document.title = getDocumentTitle(path)
    let firstFrame = 0
    let secondFrame = 0

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (isHomePath(path)) {
          const targetName = path.split('/')[2]
          const target = targetName
            ? document.querySelector(homeTargets[targetName])
            : null

          if (target) {
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
          } else if (previousPathRef.current && !isHomePath(previousPathRef.current)) {
            const savedScroll = Number(window.sessionStorage.getItem('cos-home-scroll')) || 0
            window.scrollTo({ top: savedScroll, behavior: 'auto' })
          } else if (path === '/home/top') {
            window.scrollTo({ top: 0, behavior: 'auto' })
          }
          return
        }

        window.scrollTo({ top: 0, behavior: 'auto' })
        document.querySelector('[data-route-heading]')?.focus({ preventScroll: true })
      })
    })

    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
    }
  }, [isExpandedStoriesPreview, path])

  if (isExpandedStoriesPreview) {
    return <CosStoriesExpanded />
  }

  return isHomePath(path) ? <HomePage /> : <ConceptRoute path={path} />
}

export default App
