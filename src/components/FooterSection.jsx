import { useEffect, useRef } from 'react'
import rightArrow from '../assets/icons/guidance_right_arrow.svg'

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function FooterSection() {
  const footerRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const setMotion = (name, progress, distance) => {
      footer.style.setProperty(`--footer-${name}-opacity`, progress)
      footer.style.setProperty(`--footer-${name}-y`, `${(1 - progress) * distance}px`)
    }

    const updateProgress = () => {
      frameId = 0
      const entryProgress = reducedMotion.matches
        ? 1
        : clamp(
            (window.innerHeight - footer.getBoundingClientRect().top) /
              window.innerHeight,
          )

      footer.style.setProperty('--footer-progress', entryProgress)
      setMotion('top-label', smoothstep(0.06, 0.32, entryProgress), 22)
      setMotion('title-01', smoothstep(0.1, 0.42, entryProgress), 100)
      setMotion('title-02', smoothstep(0.18, 0.5, entryProgress), 100)
      setMotion('title-03', smoothstep(0.26, 0.58, entryProgress), 100)
      setMotion('information', smoothstep(0.54, 0.86, entryProgress), 35)
      setMotion('bottom-label', smoothstep(0.64, 0.9, entryProgress), 24)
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
    <footer aria-label="COS footer" className="footer-section" ref={footerRef}>
      <p className="footer-section__top-label footer-section__top-label--region">
        COS KOREA
      </p>
      <p className="footer-section__top-label footer-section__top-label--season">
        SPRING SUMMER 2026
      </p>

      <div aria-label="DISCOVER THE WORLD OF COS" className="footer-section__title">
        <p className="footer-section__title-line footer-section__title-line--01">
          DISCOVER
        </p>
        <p className="footer-section__title-line footer-section__title-line--02">
          THE WORLD OF
        </p>
        <p className="footer-section__title-line footer-section__title-line--03 footer-section__title-muted">
          COS
        </p>
      </div>

      <a
        aria-label="Open newsletter demonstration"
        className="footer-section__newsletter"
        href="#/demo/newsletter"
      >
        <p>NEWSLETTER</p>
        <p>SIGN UP</p>
      </a>

      <div className="footer-section__link-group footer-section__link-group--follow">
        <p className="footer-section__group-label">FOLLOW COS</p>
        <div className="footer-section__link-list">
          <a href="https://www.instagram.com/cosstores/" rel="noreferrer" target="_blank">INSTAGRAM</a>
          <a href="https://uk.pinterest.com/cos/" rel="noreferrer" target="_blank">PINTEREST</a>
          <a href="https://www.youtube.com/@cosstores" rel="noreferrer" target="_blank">YOUTUBE</a>
        </div>
      </div>

      <div className="footer-section__link-group footer-section__link-group--explore">
        <p className="footer-section__group-label">EXPLORE</p>
        <div className="footer-section__link-list">
          <a href="#/collection">COLLECTIONS</a>
          <a href="#/stories/campaign">STORIES</a>
          <a href="#/design">DESIGN</a>
        </div>
      </div>

      <a className="footer-section__find-store" href="#/demo/store">
        <p>FIND A STORE</p>
        <span aria-hidden="true" className="footer-section__arrow">
          <img alt="" src={rightArrow} />
        </span>
      </a>

      <p className="footer-section__bottom-label">
        RECEIVE STORIES, COLLECTIONS AND UPDATES FROM COS.
      </p>

      <nav aria-label="Mobile footer navigation" className="footer-section__mobile-nav">
        <a href="#/home/top"><span>01</span>HOME</a>
        <a href="#/home/stories"><span>02</span>STORIES</a>
        <a href="#/collection"><span>03</span>COLLECTION</a>
        <a href="#/demo/store"><span>04</span>STORE</a>
      </nav>
    </footer>
  )
}

export default FooterSection
