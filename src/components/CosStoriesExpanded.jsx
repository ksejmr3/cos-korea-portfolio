import backgroundImage from '../assets/images/cos-stories-expanded/IMG_COS_STORIES_BACKGROUND.png'
import rightArrow from '../assets/icons/guidance_right_arrow_stories.svg'

function CosStoriesExpanded() {
  return (
    <main aria-label="COS Stories Campaign expanded preview" className="cos-stories-expanded">
      <div aria-hidden="true" className="cos-stories-expanded__background">
        <img alt="" src={backgroundImage} />
      </div>

      <div className="cos-stories-expanded__title">
        <p>CAMPAIGN</p>
        <p>SS26</p>
      </div>

      <div className="cos-stories-expanded__content">
        <p className="cos-stories-expanded__description">
          정제된 테일러링과 유연한 실루엣을 중심으로
          <br />
          절제된 형태와 자연스러운 움직임을 담아냅니다.
          <br />
          가벼운 소재와 섬세한 디테일의 조화를 통해
          <br />
          COS가 제안하는 2026 봄·여름의 새로운 균형을 만나보세요.
        </p>

        <div aria-label="Discover more" className="cos-stories-expanded__button">
          <span>DISCOVER MORE</span>
          <div aria-hidden="true" className="cos-stories-expanded__arrow-wrap">
            <img src={rightArrow} />
          </div>
        </div>
      </div>

      <p className="cos-stories-expanded__cos">COS</p>
    </main>
  )
}

export default CosStoriesExpanded
