import { useEffect, useRef } from 'react'
import knitImage from '../assets/images/new-arrivals-1/IMG_PRODUCT_03.png'
import drapeImage from '../assets/images/new-arrivals-1/IMG_PRODUCT_06.png'
import shirtImage from '../assets/images/new-arrivals-1/IMG_PRODUCT_07.png'
import storyCampaignImage from '../assets/images/cos-stories/IMG_STORY_CAMPAIGN.png'
import storyRunwayImage from '../assets/images/cos-stories/IMG_STORY_RUNWAY.png'
import storyLookbookImage from '../assets/images/cos-stories/IMG_STORY_LOOKBOOK.png'
import collectionImage01 from '../assets/images/collection-intro/IMG_COLLECTION_01.png'
import collectionImage02 from '../assets/images/collection-intro/IMG_COLLECTION_02.png'
import collectionImage03 from '../assets/images/collection-intro/IMG_COLLECTION_03.png'

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max)

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

const mobileCollectionCards = [
  {
    image: collectionImage01,
    title: 'REFINED SILHOUETTES',
    description: '절제된 선과 유연한 비율로 완성한 새로운 실루엣',
  },
  {
    image: collectionImage02,
    title: 'NEW BALANCE',
    description: '익숙한 형태에 섬세한 균형을 더한 컬렉션',
  },
  {
    image: collectionImage03,
    title: 'SPRING SUMMER 2026',
    description: '가벼운 소재와 자연스러운 움직임을 담은 시즌 에디트',
  },
]

const imageSlots = [
  [collectionImage01, knitImage, storyRunwayImage],
  [collectionImage02, storyCampaignImage, shirtImage],
  [collectionImage03, drapeImage, storyLookbookImage],
]

function CollectionIntroSection() {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 1201px) and (prefers-reduced-motion: no-preference)')
    const track = trackRef.current
    let frameId = 0

    const updateScrollState = () => {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        frameId = 0

        const sectionRect = section.getBoundingClientRect()
        const travelDistance = Math.max(window.innerHeight + sectionRect.height, 1)
        const progress = clamp((window.innerHeight - sectionRect.top) / travelDistance)
        const range = Math.max(track.offsetHeight - section.offsetHeight, 1)
        const montage = desktop.matches ? clamp(-track.getBoundingClientRect().top / range) : 0
        section.style.setProperty('--intro-cut-two', smoothstep(0.17, 0.36, montage))
        section.style.setProperty('--intro-cut-three', smoothstep(0.54, 0.73, montage))
        const enterProgress = reducedMotion.matches ? 1 : smoothstep(0.04, 0.36, progress)
        const exitProgress = reducedMotion.matches ? 0 : smoothstep(0.76, 0.98, progress)
        const visibility = enterProgress * (1 - exitProgress)

        section.style.setProperty('--collection-intro-progress', progress.toFixed(4))
        section.style.setProperty('--collection-intro-visibility', visibility.toFixed(4))
        section.style.setProperty(
          '--collection-intro-image-01-x',
          `${Math.round((1 - enterProgress) * -128 + exitProgress * 136)}px`,
        )
        section.style.setProperty(
          '--collection-intro-image-01-y',
          `${Math.round((1 - enterProgress) * 116 - exitProgress * 104)}px`,
        )
        section.style.setProperty(
          '--collection-intro-image-01-scale',
          (0.86 + enterProgress * 0.14 - exitProgress * 0.08).toFixed(4),
        )
        section.style.setProperty(
          '--collection-intro-image-02-y',
          `${Math.round((1 - enterProgress) * 128 - exitProgress * 122)}px`,
        )
        section.style.setProperty(
          '--collection-intro-image-02-scale',
          (0.88 + enterProgress * 0.12 + exitProgress * 0.055).toFixed(4),
        )
        section.style.setProperty(
          '--collection-intro-image-03-x',
          `${Math.round((1 - enterProgress) * 132 - exitProgress * 142)}px`,
        )
        section.style.setProperty(
          '--collection-intro-image-03-y',
          `${Math.round((1 - enterProgress) * -112 + exitProgress * 108)}px`,
        )
        section.style.setProperty(
          '--collection-intro-image-03-scale',
          (0.86 + enterProgress * 0.14 - exitProgress * 0.08).toFixed(4),
        )
        section.style.setProperty(
          '--collection-intro-title-y',
          `${Math.round((1 - enterProgress) * 86 - exitProgress * 72)}px`,
        )
        section.style.setProperty(
          '--collection-intro-copy-x',
          `${Math.round((1 - enterProgress) * 118 - exitProgress * 84)}px`,
        )
      })
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    reducedMotion.addEventListener('change', updateScrollState)
    desktop.addEventListener('change', updateScrollState)

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      reducedMotion.removeEventListener('change', updateScrollState)
      desktop.removeEventListener('change', updateScrollState)
      window.cancelAnimationFrame(frameId)
      ;[
        '--collection-intro-progress',
        '--collection-intro-visibility',
        '--collection-intro-image-01-x',
        '--collection-intro-image-01-y',
        '--collection-intro-image-01-scale',
        '--collection-intro-image-02-y',
        '--collection-intro-image-02-scale',
        '--collection-intro-image-03-x',
        '--collection-intro-image-03-y',
        '--collection-intro-image-03-scale',
        '--collection-intro-title-y',
        '--collection-intro-copy-x',
      ].forEach((property) => section.style.removeProperty(property))
    }
  }, [])

  return (
    <div className="collection-intro-scroll" ref={trackRef}>
      <section aria-label="Collection introduction" className="collection-intro" ref={sectionRef}>
        {imageSlots.map(([first, second, third], index) => (
          <div className={`collection-intro__image collection-intro__image--0${index + 1}`} key={first}>
            {[first, second, third].map((image) => (
              <img alt="" src={image} key={image} decoding="async" />
            ))}
          </div>
        ))}

        <h1 className="collection-intro__title">COS</h1>

        <p className="collection-intro__description">
          절제된 실루엣과 섬세한 디테일로
          <br />
          익숙한 형태에 새로운 균형을 더한
          <br />
          COS 2026 봄·여름 컬렉션입니다.
        </p>

        <div className="collection-intro__mobile-content">
          <p className="collection-intro__mobile-eyebrow">COLLECTION</p>
          <h2>COS SPRING SUMMER 2026</h2>
          <div className="collection-intro__mobile-list">
            {mobileCollectionCards.map((card) => (
              <article className="collection-intro__mobile-card" key={card.title}>
                <img alt="" src={card.image} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CollectionIntroSection
