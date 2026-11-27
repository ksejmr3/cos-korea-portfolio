import { useEffect, useRef } from 'react'
import storyRunwayImage from '../assets/images/cos-stories/IMG_STORY_RUNWAY.png'
import storyCampaignImage from '../assets/images/cos-stories/IMG_STORY_CAMPAIGN.png'
import storyLookbookImage from '../assets/images/cos-stories/IMG_STORY_LOOKBOOK.png'
import rightArrow from '../assets/icons/guidance_right_arrow_stories.svg'

const stories = [
  {
    type: 'runway',
    image: storyRunwayImage,
    x: 154,
    y: 263,
    width: 385,
    height: 594,
    title: 'RUNWAY',
    titleX: 169,
    seasonX: 358,
    labelX: 133,
    labelY: 762,
    seasonY: 827,
    number: '01',
  },
  {
    type: 'campaign',
    image: storyCampaignImage,
    x: 690,
    y: 160,
    width: 540,
    height: 800,
    number: '02',
  },
  {
    type: 'lookbook',
    image: storyLookbookImage,
    x: 1381,
    y: 263,
    width: 385,
    height: 594,
    title: 'LOOKBOOK',
    titleX: 1396,
    seasonX: 1585,
    labelX: 1360,
    labelY: 762,
    seasonY: 827,
    number: '03',
  },
]

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max)

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function CosStoriesSection() {
  const containerRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const section = sectionRef.current
    if (!container || !section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compactLayout = window.matchMedia('(max-width: 1200px)')
    const storyLinks = [...section.querySelectorAll('.cos-stories-section__story-link')]
    const campaignLink = section.querySelector('.cos-stories-section__campaign-button')
    let animationFrame = 0

    const updateProgress = () => {
      animationFrame = 0

      const containerTop = container.getBoundingClientRect().top + window.scrollY
      const scrollRange = Math.max(container.offsetHeight - section.offsetHeight, 1)
      const rawProgress = reducedMotion.matches || compactLayout.matches
        ? 0
        : clamp((window.scrollY - containerTop) / scrollRange)
      const sideExitProgress = smoothstep(0.04, 0.22, rawProgress)
      const expandProgress = smoothstep(0.1, 0.36, rawProgress)
      const copyRevealProgress = smoothstep(0.39, 0.49, rawProgress)
      const campaignExitProgress = smoothstep(0.71, 0.88, rawProgress) * 0.62
      const nextProgress = smoothstep(0.64, 0.87, rawProgress)
      const campaignTextOpacity = 1 - smoothstep(0.61, 0.69, rawProgress)
      const nextTextProgress = smoothstep(0.87, 0.94, rawProgress)
      const campaignOpacity = 1 - smoothstep(0.85, 0.88, rawProgress)
      const copyProgress = copyRevealProgress * campaignTextOpacity
      const sideOpacity = 1 - sideExitProgress
      const lookbookOpacity = 1 - sideExitProgress
      const lookbookSideFactor = sideExitProgress
      const storyLinksActive = compactLayout.matches || rawProgress <= 0.04
      const campaignLinkActive = compactLayout.matches || copyProgress >= 0.8

      storyLinks.forEach((link) => {
        link.tabIndex = storyLinksActive ? 0 : -1
        link.setAttribute('aria-hidden', storyLinksActive ? 'false' : 'true')
        link.style.pointerEvents = storyLinksActive ? 'auto' : 'none'
      })
      if (campaignLink) {
        campaignLink.tabIndex = campaignLinkActive ? 0 : -1
        campaignLink.style.pointerEvents = campaignLinkActive ? 'auto' : 'none'
      }

      section.style.setProperty('--cos-stories-raw-progress', rawProgress.toFixed(4))
      section.style.setProperty('--cos-stories-progress', expandProgress.toFixed(4))
      section.style.setProperty('--cos-stories-side-exit', sideExitProgress.toFixed(4))
      section.style.setProperty('--cos-stories-side-opacity', sideOpacity.toFixed(4))
      section.style.setProperty('--cos-stories-copy-progress', copyProgress.toFixed(4))
      section.style.setProperty('--cos-stories-text-opacity', campaignTextOpacity.toFixed(4))
      section.style.setProperty('--cos-stories-campaign-opacity', campaignOpacity.toFixed(4))
      section.style.setProperty('--cos-stories-campaign-exit', campaignExitProgress.toFixed(4))
      section.style.setProperty('--cos-stories-next-progress', nextProgress.toFixed(4))
      section.style.setProperty('--cos-stories-next-opacity', smoothstep(0.64, 0.70, rawProgress).toFixed(4))
      section.style.setProperty('--cos-stories-next-text-progress', nextTextProgress.toFixed(4))
      section.style.setProperty('--cos-stories-lookbook-opacity', lookbookOpacity.toFixed(4))
      section.style.setProperty(
        '--cos-stories-lookbook-side-x',
        `${Math.round(160 * lookbookSideFactor)}px`,
      )
      section.style.setProperty(
        '--cos-stories-lookbook-side-scale',
        (1 - 0.06 * lookbookSideFactor).toFixed(4),
      )
      section.style.setProperty(
        '--cos-stories-campaign-image-layer',
        expandProgress > 0 ? '2' : 'auto',
      )
      section.style.setProperty(
        '--cos-stories-campaign-text-layer',
        expandProgress > 0 ? '3' : 'auto',
      )
      section.style.setProperty(
        '--cos-stories-lookbook-layer',
        nextProgress > 0 ? '5' : '1',
      )
    }

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateProgress)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    reducedMotion.addEventListener('change', scheduleUpdate)
    compactLayout.addEventListener('change', scheduleUpdate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      reducedMotion.removeEventListener('change', scheduleUpdate)
      compactLayout.removeEventListener('change', scheduleUpdate)
      storyLinks.forEach((link) => {
        link.removeAttribute('aria-hidden')
        link.removeAttribute('style')
        link.tabIndex = 0
      })
      if (campaignLink) {
        campaignLink.removeAttribute('style')
        campaignLink.tabIndex = 0
      }
      section.style.removeProperty('--cos-stories-raw-progress')
      section.style.removeProperty('--cos-stories-progress')
      section.style.removeProperty('--cos-stories-side-exit')
      section.style.removeProperty('--cos-stories-side-opacity')
      section.style.removeProperty('--cos-stories-copy-progress')
      section.style.removeProperty('--cos-stories-text-opacity')
      section.style.removeProperty('--cos-stories-campaign-opacity')
      section.style.removeProperty('--cos-stories-campaign-exit')
      section.style.removeProperty('--cos-stories-next-progress')
      section.style.removeProperty('--cos-stories-next-opacity')
      section.style.removeProperty('--cos-stories-next-text-progress')
      section.style.removeProperty('--cos-stories-lookbook-opacity')
      section.style.removeProperty('--cos-stories-lookbook-side-x')
      section.style.removeProperty('--cos-stories-lookbook-side-scale')
      section.style.removeProperty('--cos-stories-campaign-image-layer')
      section.style.removeProperty('--cos-stories-campaign-text-layer')
      section.style.removeProperty('--cos-stories-lookbook-layer')
    }
  }, [])

  return (
    <div aria-label="COS Stories scroll sequence" className="cos-stories-scroll" ref={containerRef}>
      <section aria-label="COS Stories" className="cos-stories-section" ref={sectionRef}>
        <div className="cos-stories-section__mobile-heading">
          <p>COS STORIES</p>
          <h2>STORIES OF THE SEASON</h2>
        </div>
        <div className="cos-stories-section__mobile-rail">
          {stories.map((story) => (
            <a
              className="cos-stories-section__mobile-card"
              href={`#/stories/${story.type}`}
              key={`mobile-${story.number}`}
            >
              <img alt="" src={story.image} />
              <span>COS STORIES {story.number}</span>
              <strong>{story.title ?? 'CAMPAIGN'}</strong>
            </a>
          ))}
        </div>
        {stories.map((story) => (
          <img
            alt=""
            className={`cos-stories-section__image cos-stories-section__image--${story.type}`}
            height={story.height}
            key={story.number}
            src={story.image}
            style={story.type === 'campaign'
              ? undefined
              : { left: `${story.x}px`, top: `${story.y}px`, width: `${story.width}px` }}
            width={story.width}
          />
        ))}

        <div aria-hidden="true" className="cos-stories-section__lookbook-aperture">
          <img
            alt=""
            aria-hidden="true"
            className="cos-stories-section__image cos-stories-section__image--lookbook-expanded"
            src={storyLookbookImage}
          />
        </div>

        {stories.map((story) => (
          <a
            aria-label={`${story.title ?? 'Campaign'} SS26 story concept`}
            className={`cos-stories-section__story-link cos-stories-section__story-link--${story.type}`}
            href={`#/stories/${story.type}`}
            key={`link-${story.number}`}
            style={{
              height: `${story.height}px`,
              left: `${story.x}px`,
              top: `${story.y}px`,
              width: `${story.width}px`,
            }}
          />
        ))}

        <p className="cos-stories-section__campaign-title">CAMPAIGN</p>
        <p className="cos-stories-section__campaign-season">SS26</p>

        {stories.filter((story) => story.title).map((story) => (
          <div className={`cos-stories-section__side-story cos-stories-section__side-story--${story.type}`} key={story.type}>
            <p className="cos-stories-section__side-title" style={{ left: `${story.titleX}px` }}>
              {story.title}
            </p>
            <p className="cos-stories-section__side-season" style={{ left: `${story.seasonX}px`, top: `${story.seasonY}px` }}>
              SS26
            </p>
            <div className="cos-stories-section__vertical-label" style={{ left: `${story.labelX}px`, top: `${story.labelY}px` }}>
              <span>COS STORIES {story.number}</span>
            </div>
          </div>
        ))}

        <div className="cos-stories-section__campaign-label">
          <span>COS STORIES 02</span>
        </div>

        <div className="cos-stories-section__campaign-copy">
          <p className="cos-stories-section__campaign-description">
            정제된 테일러링과 유연한 실루엣을 중심으로
            <br />
            절제된 형태와 자연스러운 움직임을 담아냅니다.
            <br />
            가벼운 소재와 섬세한 디테일의 조화를 통해
            <br />
            COS가 제안하는 2026 봄·여름의 새로운 균형을 만나보세요.
          </p>

          <a
            aria-label="Discover the SS26 campaign concept"
            className="cos-stories-section__campaign-button"
            href="#/stories/campaign"
          >
            <span>DISCOVER MORE</span>
            <div aria-hidden="true" className="cos-stories-section__campaign-arrow">
              <img alt="" src={rightArrow} />
            </div>
          </a>
        </div>

        <p className="cos-stories-section__campaign-cos">COS</p>

        <div aria-hidden="true" className="cos-stories-section__lookbook-expanded-copy">
          <p>LOOKBOOK</p>
          <p>SS26</p>
        </div>
      </section>
    </div>
  )
}

export default CosStoriesSection
