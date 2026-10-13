import rightArrow from '../assets/icons/guidance_right_arrow.svg'

function FooterSection() {
  return (
    <footer aria-label="COS footer" className="footer-section">
      <p className="footer-section__top-label footer-section__top-label--region">
        COS KOREA
      </p>
      <p className="footer-section__top-label footer-section__top-label--season">
        SPRING SUMMER 2026
      </p>

      <div aria-label="DISCOVER THE WORLD OF COS" className="footer-section__title">
        <p>DISCOVER</p>
        <p>THE WORLD OF</p>
        <p className="footer-section__title-muted">COS</p>
      </div>

      <div aria-label="Newsletter" className="footer-section__newsletter">
        <p>NEWSLETTER</p>
        <p>SIGN UP</p>
      </div>

      <div className="footer-section__link-group footer-section__link-group--follow">
        <p className="footer-section__group-label">FOLLOW COS</p>
        <div className="footer-section__link-list">
          <p>INSTAGRAM</p>
          <p>PINTEREST</p>
          <p>YOUTUBE</p>
        </div>
      </div>

      <div className="footer-section__link-group footer-section__link-group--explore">
        <p className="footer-section__group-label">EXPLORE</p>
        <div className="footer-section__link-list">
          <p>COLLECTIONS</p>
          <p>STORIES</p>
          <p>DESIGN</p>
        </div>
      </div>

      <div className="footer-section__find-store">
        <p>FIND A STORE</p>
        <span aria-hidden="true" className="footer-section__arrow">
          <img alt="" src={rightArrow} />
        </span>
      </div>

      <p className="footer-section__bottom-label">
        RECEIVE STORIES, COLLECTIONS AND UPDATES FROM COS.
      </p>
    </footer>
  )
}

export default FooterSection
