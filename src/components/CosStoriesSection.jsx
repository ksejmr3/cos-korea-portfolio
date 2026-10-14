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

const EXPANSION_END_PROGRESS = 648 / 1620
const HOLD_END_PROGRESS = (648 + 540) / 1620

function CosStoriesSection() {
  const containerRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const section = sectionRef.current
    if (!container || !section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrame = 0

    const updateProgress = () => {
      animationFrame = 0

      const containerTop = container.getBoundingClientRect().top + window.scrollY
      const scrollRange = Math.max(container.offsetHeight - section.offsetHeight, 1)
      const rawProgress = reducedMotion.matches
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - containerTop) / scrollRange))
      const expandProgress = Math.min(1, rawProgress / EXPANSION_END_PROGRESS)
      const exitProgress = Math.min(
        1,
        Math.max(0, (rawProgress - HOLD_END_PROGRESS) / (1 - HOLD_END_PROGRESS)),
      )
      const copyProgress = Math.min(1, Math.max(0, (expandProgress - 0.7) / 0.3))

      section.style.setProperty('--cos-stories-progress', expandProgress.toFixed(4))
      section.style.setProperty('--cos-stories-copy-progress', (copyProgress * (1 - exitProgress)).toFixed(4))
      section.style.setProperty('--cos-stories-text-opacity', (1 - exitProgress).toFixed(4))
      section.style.setProperty(
        '--cos-stories-campaign-image-layer',
        expandProgress > 0 ? '2' : 'auto',
      )
      section.style.setProperty(
        '--cos-stories-campaign-text-layer',
        expandProgress > 0 ? '3' : 'auto',
      )
    }

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateProgress)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    reducedMotion.addEventListener('change', scheduleUpdate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      reducedMotion.removeEventListener('change', scheduleUpdate)
      section.style.removeProperty('--cos-stories-progress')
      section.style.removeProperty('--cos-stories-copy-progress')
      section.style.removeProperty('--cos-stories-text-opacity')
      section.style.removeProperty('--cos-stories-campaign-image-layer')
      section.style.removeProperty('--cos-stories-campaign-text-layer')
    }
  }, [])

  return (
    <div aria-label="COS Stories scroll sequence" className="cos-stories-scroll" ref={containerRef}>
      <section aria-label="COS Stories" className="cos-stories-section" ref={sectionRef}>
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

          <div aria-label="Discover more" className="cos-stories-section__campaign-button">
            <span>DISCOVER MORE</span>
            <div aria-hidden="true" className="cos-stories-section__campaign-arrow">
              <img alt="" src={rightArrow} />
            </div>
          </div>
        </div>

        <p className="cos-stories-section__campaign-cos">COS</p>
      </section>
    </div>
  )
}

export default CosStoriesSection
