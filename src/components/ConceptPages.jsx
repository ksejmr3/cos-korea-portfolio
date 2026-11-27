import collectionEditImage from '../assets/images/collection-edit/IMG_COLLECTION_EDIT.png'
import storyRunwayImage from '../assets/images/cos-stories/IMG_STORY_RUNWAY.png'
import storyCampaignImage from '../assets/images/cos-stories/IMG_STORY_CAMPAIGN.png'
import storyLookbookImage from '../assets/images/cos-stories/IMG_STORY_LOOKBOOK.png'
import designMainImage from '../assets/images/design-philosophy/IMG_DESIGN_MAIN.png'
import designDetailImage from '../assets/images/design-philosophy/IMG_DESIGN_DETAIL.png'
import craftImage01 from '../assets/images/material-craft/IMG_CRAFT_01.png'
import craftImage02 from '../assets/images/material-craft/IMG_CRAFT_02.png'
import craftImage03 from '../assets/images/material-craft/IMG_CRAFT_03.png'
import productImage01 from '../assets/images/new-arrivals-1/IMG_PRODUCT_01.png'
import productImage02 from '../assets/images/new-arrivals-1/IMG_PRODUCT_02.png'
import productImage03 from '../assets/images/new-arrivals-1/IMG_PRODUCT_03.png'
import productImage04 from '../assets/images/new-arrivals-1/IMG_PRODUCT_04.png'
import productImage05 from '../assets/images/new-arrivals-1/IMG_PRODUCT_05.png'
import productImage06 from '../assets/images/new-arrivals-1/IMG_PRODUCT_06.png'
import productImage07 from '../assets/images/new-arrivals-1/IMG_PRODUCT_07.png'
import productImage08 from '../assets/images/new-arrivals-2/IMG_PRODUCT_08.png'
import productImage09 from '../assets/images/new-arrivals-2/IMG_PRODUCT_09.png'
import productImage10 from '../assets/images/new-arrivals-2/IMG_PRODUCT_10.png'
import productImage11 from '../assets/images/new-arrivals-2/IMG_PRODUCT_11.png'

const products = [
  { id: '01', name: '체크 오버사이즈 블레이저', image: productImage01, note: '구조적인 체크 패턴과 여유로운 비율을 탐구한 테일러링 콘셉트입니다.' },
  { id: '02', name: '플리츠 미디 스커트', image: productImage02, note: '움직임에 따라 달라지는 플리츠의 선과 리듬을 중심으로 구성했습니다.' },
  { id: '03', name: '파인 니트 폴로 탑', image: productImage03, note: '절제된 칼라와 부드러운 니트 표면의 대비를 보여주는 콘셉트입니다.' },
  { id: '04', name: '스컬프티드 숄더백', image: productImage04, note: '간결한 곡선과 조형적인 볼륨을 강조한 액세서리 콘셉트입니다.' },
  { id: '05', name: '와이드 테일러드 팬츠', image: productImage05, note: '넓은 실루엣 안에서 균형 잡힌 드레이프를 표현한 스타일입니다.' },
  { id: '06', name: '드레이프 미디 드레스', image: productImage06, note: '유연한 소재가 만드는 자연스러운 주름과 흐름을 탐구했습니다.' },
  { id: '07', name: '릴랙스드 코튼 셔츠', image: productImage07, note: '일상적인 셔츠의 비율을 여유롭게 재해석한 콘셉트입니다.' },
  { id: '08', name: '파인 니트 가디건', image: productImage08, note: '가벼운 레이어링과 정돈된 표면감을 위한 니트 콘셉트입니다.' },
  { id: '09', name: '스트럭처드 베스트', image: productImage09, note: '단독 착용과 레이어링을 모두 고려한 구조적 베스트입니다.' },
  { id: '10', name: '슬림 레더 벨트', image: productImage10, note: '최소한의 디테일로 실루엣을 정돈하는 액세서리 콘셉트입니다.' },
  { id: '11', name: '플루이드 맥시 스커트', image: productImage11, note: '긴 길이와 유연한 소재가 만드는 연속적인 움직임을 표현했습니다.' },
]

const stories = {
  runway: {
    index: '01',
    title: 'RUNWAY',
    image: storyRunwayImage,
    description: '정제된 실루엣이 움직임에 따라 변화하는 순간을 중심으로 구성한 SS26 런웨이 콘셉트입니다.',
  },
  campaign: {
    index: '02',
    title: 'CAMPAIGN',
    image: storyCampaignImage,
    description: '절제된 형태와 자연스러운 움직임, 가벼운 소재와 섬세한 디테일의 균형을 담은 SS26 캠페인 콘셉트입니다.',
  },
  lookbook: {
    index: '03',
    title: 'LOOKBOOK',
    image: storyLookbookImage,
    description: '제품과 여백의 관계를 통해 컬렉션의 비율과 레이어링을 차분하게 살펴보는 룩북 콘셉트입니다.',
  },
}

const materials = [
  {
    id: '01',
    title: 'THE ART OF MATERIAL',
    image: craftImage01,
    copy: '소재의 표면과 드레이프가 실루엣을 결정하는 과정을 탐구한 개인 리디자인 콘텐츠입니다.',
  },
  {
    id: '02',
    title: 'CRAFTED FORM',
    image: craftImage02,
    copy: '절제된 재단과 비례를 통해 구조적인 형태가 완성되는 과정을 시각화했습니다.',
  },
  {
    id: '03',
    title: 'DETAILS THAT MATTER',
    image: craftImage03,
    copy: '봉제선과 마감처럼 작은 디테일이 전체 인상을 만드는 방식을 중심으로 구성했습니다.',
  },
]

function ConceptHeader() {
  return (
    <header className="concept-header">
      <a className="concept-header__brand" href="#/home/top">COS / SS26</a>
      <nav aria-label="Concept pages" className="concept-header__nav">
        <a href="#/collection">COLLECTION</a>
        <a href="#/stories/campaign">STORIES</a>
        <a href="#/design">DESIGN</a>
        <a href="#/materials">MATERIALS</a>
      </nav>
    </header>
  )
}

function ConceptNotice() {
  return (
    <p className="concept-page__notice">
      Independent portfolio concept. Not an official COS website.
    </p>
  )
}

function ConceptShell({ children, eyebrow, title }) {
  return (
    <main className="concept-page">
      <ConceptHeader />
      <header className="concept-page__hero">
        <p className="concept-page__eyebrow">{eyebrow}</p>
        <h1 data-route-heading tabIndex="-1">{title}</h1>
      </header>
      {children}
      <footer className="concept-page__footer">
        <ConceptNotice />
        <a href="#/home/top">RETURN TO HOME</a>
      </footer>
    </main>
  )
}

function CollectionPage({ productId }) {
  const selectedProduct = products.find((product) => product.id === productId)

  return (
    <ConceptShell
      eyebrow={selectedProduct ? `COLLECTION ITEM / ${selectedProduct.id}` : 'SPRING SUMMER 2026'}
      title={selectedProduct ? selectedProduct.name : 'NEW COLLECTION'}
    >
      <section className="concept-page__lead concept-page__lead--collection">
        <img
          alt="SS26 테일러링 컬렉션 콘셉트"
          className="concept-page__lead-image"
          src={selectedProduct?.image ?? collectionEditImage}
        />
        <div className="concept-page__lead-copy">
          <p>{selectedProduct?.note ?? '정제된 실루엣과 섬세한 균형을 중심으로 구성한 SS26 개인 리디자인 컬렉션입니다.'}</p>
          <p>가격·재고·구매 기능을 제공하지 않는 포트폴리오용 콘셉트 화면입니다.</p>
          {selectedProduct && <a href="#/collection">VIEW FULL COLLECTION</a>}
        </div>
      </section>

      <section aria-label="Collection items" className="concept-grid concept-grid--products">
        {products.map((product) => (
          <a
            aria-current={product.id === productId ? 'page' : undefined}
            className="concept-card"
            href={`#/collection/product/${product.id}`}
            key={product.id}
          >
            <img alt={product.name} src={product.image} />
            <div className="concept-card__caption">
              <span>{product.id}</span>
              <p>{product.name}</p>
            </div>
          </a>
        ))}
      </section>
    </ConceptShell>
  )
}

function StoryPage({ slug }) {
  const activeStory = stories[slug]
  if (!activeStory) return <NotFoundPage />

  return (
    <ConceptShell eyebrow={`COS STORIES / ${activeStory.index}`} title={activeStory.title}>
      <section className="concept-page__lead concept-page__lead--story">
        <img alt={`${activeStory.title} SS26 콘셉트`} className="concept-page__lead-image" src={activeStory.image} />
        <div className="concept-page__lead-copy">
          <p>{activeStory.description}</p>
          <p>기존 홈 이미지와 문구를 확장한 개인 포트폴리오용 편집 콘텐츠입니다.</p>
        </div>
      </section>

      <nav aria-label="Other COS stories" className="concept-story-nav">
        {Object.entries(stories).map(([storySlug, story]) => (
          <a aria-current={storySlug === slug ? 'page' : undefined} href={`#/stories/${storySlug}`} key={storySlug}>
            <span>{story.index}</span>
            <strong>{story.title}</strong>
          </a>
        ))}
      </nav>
    </ConceptShell>
  )
}

function DesignPage() {
  return (
    <ConceptShell eyebrow="FORM / FUNCTION / LONGEVITY" title="MADE FOR EVERYDAY">
      <section className="concept-page__design-layout">
        <img alt="절제된 셔츠와 팬츠 스타일링" className="concept-page__design-main" src={designMainImage} />
        <div className="concept-page__design-copy">
          <img alt="테일러드 재킷 디자인 디테일" src={designDetailImage} />
          <p>형태와 기능의 균형을 바탕으로 일상의 움직임을 고려하고, 절제된 실루엣과 섬세한 디테일을 탐구합니다.</p>
          <p>이 설명은 COS Korea 개인 리디자인을 위해 작성한 콘셉트 카피입니다.</p>
        </div>
      </section>
    </ConceptShell>
  )
}

function MaterialsPage({ materialId }) {
  const selectedMaterial = materials.find((material) => material.id === materialId)

  return (
    <ConceptShell
      eyebrow={selectedMaterial ? `MATERIAL STUDY / ${selectedMaterial.id}` : 'MATERIAL / FORM / DETAIL'}
      title={selectedMaterial?.title ?? 'MATERIALS SHAPED WITH CARE'}
    >
      {selectedMaterial && (
        <section className="concept-page__lead concept-page__lead--material">
          <img alt={selectedMaterial.title} className="concept-page__lead-image" src={selectedMaterial.image} />
          <div className="concept-page__lead-copy">
            <p>{selectedMaterial.copy}</p>
            <a href="#/materials">VIEW ALL MATERIAL STUDIES</a>
          </div>
        </section>
      )}

      <section aria-label="Material studies" className="concept-grid concept-grid--materials">
        {materials.map((material) => (
          <a
            aria-current={material.id === materialId ? 'page' : undefined}
            className="concept-card"
            href={`#/materials/${material.id}`}
            key={material.id}
          >
            <img alt={material.title} src={material.image} />
            <div className="concept-card__caption">
              <span>{material.id}</span>
              <p>{material.title}</p>
            </div>
            <p className="concept-card__description">{material.copy}</p>
          </a>
        ))}
      </section>
    </ConceptShell>
  )
}

function DemoPage({ type }) {
  const isNewsletter = type === 'newsletter'
  return (
    <ConceptShell
      eyebrow="PORTFOLIO DEMONSTRATION"
      title={isNewsletter ? 'NEWSLETTER' : 'FIND A STORE'}
    >
      <section className="concept-demo">
        <p>
          {isNewsletter
            ? '이 화면은 구독 흐름을 설명하기 위한 데모입니다. 이메일 주소를 입력받거나 저장하지 않습니다.'
            : '이 화면은 매장 찾기 기능의 자리와 탐색 흐름을 보여주는 데모입니다. 확인되지 않은 매장 주소나 위치 정보는 제공하지 않습니다.'}
        </p>
        <a href="#/home/footer">RETURN TO FOOTER</a>
      </section>
    </ConceptShell>
  )
}

export function NotFoundPage() {
  return (
    <ConceptShell eyebrow="404 / CONCEPT ROUTE" title="PAGE NOT FOUND">
      <section className="concept-demo">
        <p>요청한 포트폴리오 콘셉트 페이지를 찾을 수 없습니다.</p>
        <a href="#/home/top">RETURN TO HOME</a>
      </section>
    </ConceptShell>
  )
}

export function ConceptRoute({ path }) {
  if (path === '/collection') return <CollectionPage />
  if (path.startsWith('/collection/product/')) {
    const productId = path.split('/').at(-1)
    return products.some((product) => product.id === productId)
      ? <CollectionPage productId={productId} />
      : <NotFoundPage />
  }
  if (path.startsWith('/stories/')) return <StoryPage slug={path.split('/').at(-1)} />
  if (path === '/design') return <DesignPage />
  if (path === '/materials') return <MaterialsPage />
  if (path.startsWith('/materials/')) {
    const materialId = path.split('/').at(-1)
    return materials.some((material) => material.id === materialId)
      ? <MaterialsPage materialId={materialId} />
      : <NotFoundPage />
  }
  if (path === '/demo/newsletter') return <DemoPage type="newsletter" />
  if (path === '/demo/store') return <DemoPage type="store" />
  return <NotFoundPage />
}
