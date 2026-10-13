import { useEffect, useRef } from 'react'
import collectionEditImage from '../assets/images/collection-edit/IMG_COLLECTION_EDIT.png'

function CollectionEditSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrame = 0

    const updateImageScale = () => {
      animationFrame = 0

      if (reducedMotion.matches) {
        section.style.setProperty('--collection-edit-image-scale', '1')
        return
      }

      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - section.getBoundingClientRect().top) / window.innerHeight),
      )
      const scale = 0.84 + progress * 0.16
      section.style.setProperty('--collection-edit-image-scale', scale.toFixed(4))
    }

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateImageScale)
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
      section.style.removeProperty('--collection-edit-image-scale')
    }
  }, [])

  return (
    <section aria-label="Collection edit" className="collection-edit" ref={sectionRef}>
      <img
        alt=""
        className="collection-edit__image"
        height="1080"
        src={collectionEditImage}
        width="1920"
      />

      <div className="collection-edit__info">
        <p className="collection-edit__number">01</p>
        <p className="collection-edit__label">COLLECTION EDIT</p>
        <p className="collection-edit__description">
          정제된 실루엣과
          <br />
          섬세한 균형으로 완성한
          <br />
          새로운 테일러링
        </p>
        <p className="collection-edit__title">TAILORING</p>
      </div>
    </section>
  )
}

export default CollectionEditSection
