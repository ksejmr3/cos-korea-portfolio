import quietEleganceImage from '../assets/images/season-message/IMG_QUIET_ELEGANCE.png'
import timelessDesignImage from '../assets/images/season-message/IMG_TIMELESS_DESIGN.png'

function SeasonMessageSection() {
  return (
    <section aria-label="Season message" className="season-message">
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
    </section>
  )
}

export default SeasonMessageSection
