import { useEffect, useRef } from 'react'
import designMainImage from '../assets/images/design-philosophy/IMG_DESIGN_MAIN.png'
import designDetailImage from '../assets/images/design-philosophy/IMG_DESIGN_DETAIL.png'
import rightArrow from '../assets/icons/guidance_right_arrow.svg'

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function DesignPhilosophySection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const setMotion = (name, progress, distance, startScale = 1) => {
      section.style.setProperty(`--design-${name}-opacity`, progress)
      section.style.setProperty(`--design-${name}-y`, `${(1 - progress) * distance}px`)
      section.style.setProperty(
        `--design-${name}-scale`,
        startScale + (1 - startScale) * progress,
      )
    }

    const updateProgress = () => {
      frameId = 0
      const entryProgress = reducedMotion.matches
        ? 1
        : clamp(
            (window.innerHeight - section.getBoundingClientRect().top) /
              window.innerHeight,
          )

      section.style.setProperty('--design-progress', entryProgress)
      setMotion('eyebrow', smoothstep(0.04, 0.3, entryProgress), 28)
      setMotion('main', smoothstep(0.06, 0.42, entryProgress), 100, 0.96)
      setMotion('detail', smoothstep(0.24, 0.6, entryProgress), 80, 0.94)
      setMotion('detail-label', smoothstep(0.38, 0.68, entryProgress), 36)
      setMotion('title', smoothstep(0.46, 0.76, entryProgress), 56)
      setMotion('description', smoothstep(0.58, 0.84, entryProgress), 38)
      setMotion('button', smoothstep(0.68, 0.92, entryProgress), 28)
    }

    const scheduleUpdate = () => {
      if (!frameId) frameId = requestAnimationFrame(updateProgress)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    reducedMotion.addEventListener('change', scheduleUpdate)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      reducedMotion.removeEventListener('change', scheduleUpdate)
    }
  }, [])

  return (
    <section
      aria-label="Design philosophy"
      className="design-philosophy"
      ref={sectionRef}
    >
      <p className="design-philosophy__eyebrow design-philosophy__eyebrow--left">
        DESIGNED WITH
        <br />
        PURPOSE
        <br />
        COS
      </p>
      <p className="design-philosophy__eyebrow design-philosophy__eyebrow--right">
        FORM
        <br />
        FUNCTION
        <br />
        LONGEVITY
      </p>

      <div className="design-philosophy__image-frame design-philosophy__image-frame--main">
        <img alt="" src={designMainImage} />
      </div>
      <div className="design-philosophy__image-frame design-philosophy__image-frame--detail">
        <img alt="" src={designDetailImage} />
      </div>

      <p className="design-philosophy__detail-label">
        SS26 COLLECTION
        <br />
        DESIGN DETAIL
      </p>

      <h2 className="design-philosophy__title">
        <span>MADE FOR </span>
        <span>EVERYDAY </span>
      </h2>

      <p className="design-philosophy__description">
        형태와 기능의 균형을 바탕으로 일상의 움직임을 고려한 디자인을 제안하며
        <br />
        절제된 실루엣과 섬세한 디테일로 오래도록 함께할 옷을 만듭니다.
      </p>

      <a
        aria-label="Discover the design philosophy concept"
        className="design-philosophy__button"
        href="#/design"
      >
        <span>DISCOVER</span>
        <div aria-hidden="true" className="design-philosophy__arrow-wrap">
          <img alt="" src={rightArrow} />
        </div>
      </a>
    </section>
  )
}

export default DesignPhilosophySection
