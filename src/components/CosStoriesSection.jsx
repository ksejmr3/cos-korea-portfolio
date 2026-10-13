import storyRunwayImage from '../assets/images/cos-stories/IMG_STORY_RUNWAY.png'
import storyCampaignImage from '../assets/images/cos-stories/IMG_STORY_CAMPAIGN.png'
import storyLookbookImage from '../assets/images/cos-stories/IMG_STORY_LOOKBOOK.png'

const stories = [
  {
    type: 'runway',
    image: storyRunwayImage,
    x: 154,
    y: 263,
    width: 385,
    height: 594,
    title: 'RUNWAY',
    titleX: 169,
    seasonX: 358,
    labelX: 133,
    labelY: 762,
    seasonY: 827,
    number: '01',
  },
  {
    type: 'campaign',
    image: storyCampaignImage,
    x: 690,
    y: 160,
    width: 540,
    height: 800,
    number: '02',
  },
  {
    type: 'lookbook',
    image: storyLookbookImage,
    x: 1381,
    y: 263,
    width: 385,
    height: 594,
    title: 'LOOKBOOK',
    titleX: 1396,
    seasonX: 1585,
    labelX: 1360,
    labelY: 762,
    seasonY: 827,
    number: '03',
  },
]

function CosStoriesSection() {
  return (
    <section aria-label="COS Stories" className="cos-stories-section">
      {stories.map((story) => (
        <img
          alt=""
          className={`cos-stories-section__image cos-stories-section__image--${story.type}`}
          height={story.height}
          key={story.number}
          src={story.image}
          style={{ left: `${story.x}px`, top: `${story.y}px`, width: `${story.width}px` }}
          width={story.width}
        />
      ))}

      <p className="cos-stories-section__campaign-title">CAMPAIGN</p>
      <p className="cos-stories-section__campaign-season">SS26</p>

      {stories.filter((story) => story.title).map((story) => (
        <div className={`cos-stories-section__side-story cos-stories-section__side-story--${story.type}`} key={story.type}>
          <p className="cos-stories-section__side-title" style={{ left: `${story.titleX}px` }}>
            {story.title}
          </p>
          <p className="cos-stories-section__side-season" style={{ left: `${story.seasonX}px`, top: `${story.seasonY}px` }}>
            SS26
          </p>
          <div className="cos-stories-section__vertical-label" style={{ left: `${story.labelX}px`, top: `${story.labelY}px` }}>
            <span>COS STORIES {story.number}</span>
          </div>
        </div>
      ))}

      <div className="cos-stories-section__campaign-label">
        <span>COS STORIES 02</span>
      </div>
    </section>
  )
}

export default CosStoriesSection
