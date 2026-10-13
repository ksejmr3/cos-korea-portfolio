import { useEffect, useRef } from 'react'
import heroMain from '../assets/images/hero/IMG_HERO_MAIN.png'
import heroSub from '../assets/images/hero/IMG_HERO_SUB.png'

function HeroSection({ children }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return undefined

    let frameId = 0

    const updateScrollState = () => {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        frameId = 0

        const sectionTop = section.getBoundingClientRect().top
        const scrollDistance = Math.min(Math.max(-sectionTop, 0), section.offsetHeight)

        section.style.setProperty('--hero-scroll-offset', `${scrollDistance}px`)
      })
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      window.cancelAnimationFrame(frameId)
      section.style.removeProperty('--hero-scroll-offset')
    }
  }, [])

  return (
    <section aria-label="COS Korea Spring Summer 2026" className="hero-section" ref={sectionRef}>
      <img alt="" className="hero-section__image hero-section__image--main" src={heroMain} />
      <img alt="" className="hero-section__image hero-section__image--sub" src={heroSub} />

      {children}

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
