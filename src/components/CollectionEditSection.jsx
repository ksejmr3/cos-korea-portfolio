import { useEffect, useRef } from 'react'
import tailoringImage from '../assets/images/collection-edit/IMG_COLLECTION_EDIT.png'
import knitwearImage from '../assets/images/new-arrivals-1/IMG_PRODUCT_03.png'
import accessoriesImage from '../assets/images/new-arrivals-1/IMG_PRODUCT_04.png'

const editions = [
  { title: 'TAILORING', image: tailoringImage, description: '구조적인 실루엣과 정교한 비율로 완성한 새로운 테일러링.' },
  { title: 'KNITWEAR', image: knitwearImage, description: '가벼운 소재와 섬세한 텍스처로 만나는 시즌 니트웨어.' },
  { title: 'ACCESSORIES', image: accessoriesImage, description: '일상의 스타일을 완성하는 가방과 액세서리.' },
]

const clamp = (value) => Math.min(1, Math.max(0, value))

function CollectionEditSection() {
  const trackRef = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const desktop = window.matchMedia('(min-width: 1201px) and (prefers-reduced-motion: no-preference)')
    const scenes = Array.from(stage.children)
    let frame = 0

    function update() {
      frame = 0
      if (!desktop.matches) {
        scenes.forEach((scene) => scene.querySelector('.collection-edit__info').removeAttribute('aria-hidden'))
        return
      }

      const range = Math.max(track.offsetHeight - stage.offsetHeight, 1)
      const progress = clamp(-track.getBoundingClientRect().top / range)
      const position = progress * editions.length
      const activeIndex = Math.min(editions.length - 1, Math.floor(position))

      scenes.forEach((scene, index) => {
        // Give the incoming photograph the first half of each boundary interval.
        const reveal = index === 0 ? 1 : clamp((position - index + 0.30) / 0.60)
        scene.style.setProperty('--edit-reveal', String(reveal))
        scene.querySelector('.collection-edit__info').setAttribute('aria-hidden', String(index !== activeIndex))
      })
      stage.style.setProperty('--collection-edit-progress', progress.toFixed(4))
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    desktop.addEventListener('change', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      desktop.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <div className="collection-edit-scroll collection-edit-scroll--editions" ref={trackRef}>
      <section aria-label="Collection edit" className="collection-edit" ref={stageRef}>
        {editions.map(({ title, image, description }, index) => (
          <article className="collection-edit__edition" key={title}>
            <img alt="" className="collection-edit__image" src={image} decoding="async" />
            <div className="collection-edit__info">
              <p className="collection-edit__number">{String(index + 1).padStart(2, '0')}</p>
              <p className="collection-edit__label">COLLECTION EDIT</p>
              <p className="collection-edit__description">{description}</p>
              <p className="collection-edit__title">{title}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export default CollectionEditSection
