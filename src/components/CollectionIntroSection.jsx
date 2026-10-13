import collectionImage01 from '../assets/images/collection-intro/IMG_COLLECTION_01.png'
import collectionImage02 from '../assets/images/collection-intro/IMG_COLLECTION_02.png'
import collectionImage03 from '../assets/images/collection-intro/IMG_COLLECTION_03.png'

function CollectionIntroSection() {
  return (
    <section aria-label="Collection introduction" className="collection-intro">
      <img
        alt=""
        className="collection-intro__image collection-intro__image--01"
        src={collectionImage01}
      />
      <img
        alt=""
        className="collection-intro__image collection-intro__image--02"
        src={collectionImage02}
      />
      <img
        alt=""
        className="collection-intro__image collection-intro__image--03"
        src={collectionImage03}
      />

      <h1 className="collection-intro__title">COS</h1>

      <p className="collection-intro__description">
        절제된 실루엣과 섬세한 디테일로
        <br />
        익숙한 형태에 새로운 균형을 더한
        <br />
        COS 2026 봄·여름 컬렉션입니다.
      </p>
    </section>
  )
}

export default CollectionIntroSection
