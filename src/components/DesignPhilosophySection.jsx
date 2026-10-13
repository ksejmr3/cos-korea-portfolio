import designMainImage from '../assets/images/design-philosophy/IMG_DESIGN_MAIN.png'
import designDetailImage from '../assets/images/design-philosophy/IMG_DESIGN_DETAIL.png'
import rightArrow from '../assets/icons/guidance_right_arrow.svg'

function DesignPhilosophySection() {
  return (
    <section aria-label="Design philosophy" className="design-philosophy">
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

      <div aria-label="Discover" className="design-philosophy__button">
        <span>DISCOVER</span>
        <div aria-hidden="true" className="design-philosophy__arrow-wrap">
          <img alt="" src={rightArrow} />
        </div>
      </div>
    </section>
  )
}

export default DesignPhilosophySection
