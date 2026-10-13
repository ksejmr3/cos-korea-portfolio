import collectionEditImage from '../assets/images/collection-edit/IMG_COLLECTION_EDIT.png'

function CollectionEditSection() {
  return (
    <section aria-label="Collection edit" className="collection-edit">
      <img
        alt=""
        className="collection-edit__image"
        height="1080"
        src={collectionEditImage}
        width="1920"
      />

      <div className="collection-edit__info">
        <p className="collection-edit__number">01</p>
        <p className="collection-edit__label">COLLECTION EDIT</p>
        <p className="collection-edit__description">
          정제된 실루엣과
          <br />
          섬세한 균형으로 완성한
          <br />
          새로운 테일러링
        </p>
        <p className="collection-edit__title">TAILORING</p>
      </div>
    </section>
  )
}

export default CollectionEditSection
