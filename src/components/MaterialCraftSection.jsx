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
  { id: '01', left: 502, top: 844 },
  { id: '02', left: 1101, top: 628 },
  { id: '03', left: 1702, top: 769 },
]

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

const smoothstep = (start, end, value) => {
  const progress = clamp((value - start) / (end - start))
  return progress * progress * (3 - 2 * progress)
}

function MaterialCraftArrow({ id, left, top }) {
  return (
    <a
      aria-label={`View material study ${id}`}
      className={`material-craft__arrow material-craft__arrow--${id}`}
      href={`#/materials/${id}`}
      style={{ left, top }}
    >
      <img alt="" src={rightArrow} />
    </a>
  )
}

function MaterialCraftSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const setMotion = (name, progress, distance, startScale = 1) => {
      section.style.setProperty(`--material-${name}-opacity`, progress)
      section.style.setProperty(`--material-${name}-y`, `${(1 - progress) * distance}px`)
      section.style.setProperty(
        `--material-${name}-scale`,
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

      section.style.setProperty('--material-craft-progress', entryProgress)
      setMotion('title', smoothstep(0.05, 0.32, entryProgress), 30, 0.96)
      const cardMotion = [
        [0.27, 0.65, 0.36, 76],
        [0.40, 0.78, 0.30, 42],
        [0.53, 0.90, 0.22, 96],
      ]
      cardMotion.forEach(([start, end, travel, vertical], index) => {
        const name = `card-0${index + 1}`
        const position = smoothstep(start, end, entryProgress)
        setMotion(name, position, vertical)
        section.style.setProperty(`--material-${name}-x`, `${(1 - position) * travel * 100}vw`)
        section.style.setProperty(`--material-${name}-opacity`, smoothstep(start, start + 0.07, entryProgress))
      })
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

      <div className="material-craft__card-rail">
        {craftCards.map((card) => (
          <a
            aria-label={`${card.description} concept`}
            className={`material-craft__card material-craft__card--${card.id}`}
            href={`#/materials/${card.id}`}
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
          </a>
        ))}
      </div>

      {craftArrows.map((arrow) => (
        <MaterialCraftArrow key={arrow.id} {...arrow} />
      ))}
    </section>
  )
}

export default MaterialCraftSection
