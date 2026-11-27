import { useEffect, useRef } from 'react'
import heroMain from '../assets/images/hero/IMG_HERO_MAIN.png'
import heroSub from '../assets/images/hero/IMG_HERO_SUB.png'

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max)

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function HeroSection({ children }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const updateScrollState = () => {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        frameId = 0

        const sectionTop = section.getBoundingClientRect().top
        const sectionHeight = Math.max(section.offsetHeight, 1)
        const scrollDistance = clamp(-sectionTop, 0, sectionHeight)
        const progress = reducedMotion.matches ? 0 : scrollDistance / sectionHeight
        const titleExit = smoothstep(0.22, 0.88, progress)
        const formExit = smoothstep(0.32, 0.95, progress)
        const copyExit = smoothstep(0.46, 0.94, progress)
        const imageExit = smoothstep(0.82, 1, progress)
        const headerExit = smoothstep(0.84, 1, progress)

        section.style.setProperty('--hero-progress', progress.toFixed(4))
        section.style.setProperty('--hero-header-y', reducedMotion.matches ? '0px' : `${scrollDistance}px`)
        section.style.setProperty('--hero-header-opacity', (1 - headerExit).toFixed(4))
        section.style.setProperty('--hero-main-y', `${Math.round(progress * 250)}px`)
        section.style.setProperty('--hero-main-scale', (1 + progress * 0.045).toFixed(4))
        section.style.setProperty('--hero-main-opacity', (1 - imageExit * 0.58).toFixed(4))
        section.style.setProperty('--hero-sub-y', `${Math.round(progress * -168)}px`)
        section.style.setProperty('--hero-sub-scale', (1 + progress * 0.03).toFixed(4))
        section.style.setProperty('--hero-sub-opacity', (1 - smoothstep(0.66, 0.98, progress)).toFixed(4))
        section.style.setProperty('--hero-modern-y', `${Math.round(titleExit * -160)}px`)
        section.style.setProperty('--hero-form-y', `${Math.round(formExit * -82)}px`)
        section.style.setProperty('--hero-title-opacity', (1 - titleExit).toFixed(4))
        section.style.setProperty('--hero-modern-x', `${Math.round(titleExit * -84)}px`)
        section.style.setProperty('--hero-form-x', `${Math.round(formExit * 104)}px`)
        section.style.setProperty('--hero-copy-y', `${Math.round(copyExit * -92)}px`)
        section.style.setProperty('--hero-copy-opacity', (1 - copyExit).toFixed(4))
      })
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    reducedMotion.addEventListener('change', updateScrollState)

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      reducedMotion.removeEventListener('change', updateScrollState)
      window.cancelAnimationFrame(frameId)
      ;[
        '--hero-progress',
        '--hero-header-y',
        '--hero-header-opacity',
        '--hero-main-y',
        '--hero-main-scale',
        '--hero-main-opacity',
        '--hero-sub-y',
        '--hero-sub-scale',
        '--hero-sub-opacity',
        '--hero-modern-y',
        '--hero-form-y',
        '--hero-title-opacity',
        '--hero-modern-x',
        '--hero-form-x',
        '--hero-copy-y',
        '--hero-copy-opacity',
      ].forEach((property) => section.style.removeProperty(property))
    }
  }, [])

  return (
    <section aria-label="COS Korea Spring Summer 2026" className="hero-section" ref={sectionRef}>
      <img alt="" className="hero-section__image hero-section__image--main" src={heroMain} />
      <img alt="" className="hero-section__image hero-section__image--sub" src={heroSub} />

      {children}

      <p className="hero-section__mobile-kicker">SPRING SUMMER 2026</p>

      <div className="hero-section__title">
        <p className="hero-section__title-modern">MODERN</p>
        <p className="hero-section__title-form">FORM</p>
      </div>

      <div className="hero-section__side-label">
        <span>COS COLLECTION 2026</span>
      </div>

      <p className="hero-section__description">
        <span>새로운 계절을 위한 컬렉션</span>
        <span>정제된 형태와 자연스러운 실루엣</span>
      </p>
    </section>
  )
}

export default HeroSection
