import { useEffect, useRef } from 'react'
import quietEleganceImage from '../assets/images/season-message/IMG_QUIET_ELEGANCE.png'
import timelessDesignImage from '../assets/images/season-message/IMG_TIMELESS_DESIGN.png'

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max)

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function SeasonMessageSection() {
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

        const sectionRect = section.getBoundingClientRect()
        const travelDistance = Math.max(window.innerHeight + sectionRect.height, 1)
        const progress = clamp((window.innerHeight - sectionRect.top) / travelDistance)
        const enterProgress = reducedMotion.matches ? 1 : smoothstep(0.05, 0.38, progress)
        const exitProgress = reducedMotion.matches ? 0 : smoothstep(0.74, 0.98, progress)
        const capsuleEnter = reducedMotion.matches ? 1 : smoothstep(0.09, 0.44, progress)
        const secondLine = reducedMotion.matches ? 1 : smoothstep(0.12, 0.46, progress)
        const visibility = enterProgress * (1 - exitProgress)

        section.style.setProperty('--season-progress', progress.toFixed(4))
        section.style.setProperty('--season-opacity', visibility.toFixed(4))
        section.style.setProperty('--season-capsule-y', `${36 * (1 - capsuleEnter)}px`)
        section.style.setProperty('--season-second-line-y', `${64 * (1 - secondLine)}px`)
        section.style.setProperty(
          '--season-wrap-y',
          `${Math.round((1 - enterProgress) * 72 - exitProgress * 58)}px`,
        )
        section.style.setProperty(
          '--season-quiet-title-x',
          `${Math.round((1 - enterProgress) * -248 + exitProgress * 92)}px`,
        )
        section.style.setProperty(
          '--season-quiet-image-x',
          `${Math.round((1 - enterProgress) * 168 - exitProgress * 64)}px`,
        )
        section.style.setProperty(
          '--season-timeless-image-x',
          `${Math.round((1 - enterProgress) * -184 + exitProgress * 70)}px`,
        )
        section.style.setProperty(
          '--season-timeless-title-x',
          `${Math.round((1 - enterProgress) * 260 - exitProgress * 96)}px`,
        )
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
        '--season-progress',
        '--season-opacity',
        '--season-capsule-y',
        '--season-second-line-y',
        '--season-wrap-y',
        '--season-quiet-title-x',
        '--season-quiet-image-x',
        '--season-timeless-image-x',
        '--season-timeless-title-x',
      ].forEach((property) => section.style.removeProperty(property))
    }
  }, [])

  return (
    <section aria-label="Season message" className="season-message" ref={sectionRef}>
      <div className="season-message__mobile-heading">
        <p>SEASON MESSAGE</p>
        <h2>QUIET ELEGANCE</h2>
      </div>
      <div className="season-message__wrap">
        <div className="season-message__card season-message__card--quiet">
          <p className="season-message__title season-message__title--quiet">
            <span className="season-message__title-fallback">Quiet </span>
            <span className="season-message__title-dm">Elegance</span>
          </p>
          <img
            alt=""
            className="season-message__image season-message__image--quiet"
            src={quietEleganceImage}
          />
        </div>

        <div className="season-message__card season-message__card--timeless">
          <img
            alt=""
            className="season-message__image season-message__image--timeless"
            src={timelessDesignImage}
          />
          <p className="season-message__title season-message__title--timeless">
            <span className="season-message__title-fallback">Timeless </span>
            <span className="season-message__title-dm">Design</span>
          </p>
        </div>
      </div>
      <a className="season-message__mobile-link" href="#/collection">DISCOVER</a>
    </section>
  )
}

export default SeasonMessageSection
