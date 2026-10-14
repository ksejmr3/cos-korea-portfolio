import { useEffect, useRef } from 'react'
import craftImage01 from '../assets/images/material-craft/IMG_CRAFT_01.png'
import craftImage02 from '../assets/images/material-craft/IMG_CRAFT_02.png'
import craftImage03 from '../assets/images/material-craft/IMG_CRAFT_03.png'
import rightArrow from '../assets/icons/guidance_right_arrow.svg'

const craftCards = [
  {
    id: '01',
    image: craftImage01,
    description: 'THE ART OF MATERIAL',
    left: 181,
    top: 338,
    descriptionWidth: 334,
  },
  {
    id: '02',
    image: craftImage02,
    description: 'CRAFTED FORM',
    left: 780,
    top: 132,
    descriptionWidth: 243,
  },
  {
    id: '03',
    image: craftImage03,
    description: 'DETAILS THAT MATTER',
    left: 1381,
    top: 263,
    descriptionWidth: 359,
  },
]

const craftArrows = [
  { left: 502, top: 844 },
  { left: 1101, top: 628 },
  { left: 1702, top: 769 },
]

function MaterialCraftArrow({ left, top }) {
  return (
    <div
      aria-hidden="true"
      className="material-craft__arrow"
      style={{ left, top }}
    >
      <img alt="" src={rightArrow} />
    </div>
  )
}

function MaterialCraftSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    let frameId = 0
    const updateProgress = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY
        const scrollProgress = Math.min(
          1,
          Math.max(0, (window.scrollY - sectionTop) / section.offsetHeight),
        )

        section.style.setProperty('--material-craft-progress', scrollProgress)
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <section
      aria-label="Material and craft"
      className="material-craft"
      ref={sectionRef}
    >
      <div aria-label="MATERIALS SHAPED WITH CARE" className="material-craft__title">
        <p className="material-craft__title-line material-craft__title-line--materials">
          MATERIALS
        </p>
        <p className="material-craft__title-line material-craft__title-line--shaped">
          SHAPED WITH
        </p>
        <p className="material-craft__title-line material-craft__title-line--care">
          CARE
        </p>
      </div>

      {craftCards.map((card) => (
        <div
          className={`material-craft__card material-craft__card--${card.id}`}
          key={card.id}
          style={{ left: card.left, top: card.top }}
        >
          <img alt="" className="material-craft__image" src={card.image} />
          <p
            className="material-craft__description"
            style={{ width: card.descriptionWidth }}
          >
            {card.description}
          </p>
        </div>
      ))}

      {craftArrows.map((arrow) => (
        <MaterialCraftArrow key={`${arrow.left}-${arrow.top}`} {...arrow} />
      ))}
    </section>
  )
}

export default MaterialCraftSection
