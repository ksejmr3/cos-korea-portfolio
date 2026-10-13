import heroMain from '../assets/images/hero/IMG_HERO_MAIN.png'
import heroSub from '../assets/images/hero/IMG_HERO_SUB.png'

function HeroSection({ children }) {
  return (
    <section aria-label="COS Korea Spring Summer 2026" className="hero-section">
      <img alt="" className="hero-section__image hero-section__image--main" src={heroMain} />
      <img alt="" className="hero-section__image hero-section__image--sub" src={heroSub} />

      {children}

      <div className="hero-section__title">
        <p className="hero-section__title-modern">MODERN</p>
        <p className="hero-section__title-form">FORM</p>
      </div>

      <div className="hero-section__side-label">
        <span>COS COLLECTION 2026</span>
      </div>

      <p className="hero-section__description">
        <span>새로운 계절을 위한 컬렉션</span>
        <span>정제된 형태와 자연스러운 실루엣</span>
      </p>
    </section>
  )
}

export default HeroSection
