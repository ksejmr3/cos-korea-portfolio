import productImage05 from '../assets/images/new-arrivals-1/IMG_PRODUCT_05.png'
import productImage06 from '../assets/images/new-arrivals-1/IMG_PRODUCT_06.png'
import productImage07 from '../assets/images/new-arrivals-1/IMG_PRODUCT_07.png'
import productImage08 from '../assets/images/new-arrivals-2/IMG_PRODUCT_08.png'
import productImage09 from '../assets/images/new-arrivals-2/IMG_PRODUCT_09.png'
import productImage10 from '../assets/images/new-arrivals-2/IMG_PRODUCT_10.png'
import productImage11 from '../assets/images/new-arrivals-2/IMG_PRODUCT_11.png'
import rightArrow from '../assets/icons/guidance_right_arrow.svg'

const continuedProducts = [
  { number: '05', image: productImage05, name: '와이드 테일러드 팬츠', x: 412, nameWidth: 199 },
  { number: '06', image: productImage06, name: '드레이프 미디 드레스', x: 784, nameWidth: 199 },
]

const products = [
  { number: '08', image: productImage08, name: '파인 니트 가디건', x: 40, y: 354, nameWidth: 169 },
  { number: '09', image: productImage09, name: '스트럭처드 베스트', x: 412, y: 883, nameWidth: 184 },
  { number: '10', image: productImage10, name: '슬림 레더 벨트', x: 784, y: 883, nameWidth: 146 },
  { number: '11', image: productImage11, name: '플루이드 맥시 스커트', x: 1528, y: 883, nameWidth: 213 },
]

function NewArrivalsTwoSection() {
  return (
    <section aria-label="New arrivals" className="new-arrivals-two">
      {continuedProducts.map((product) => (
        <article
          aria-hidden="true"
          className="new-arrivals-two__continued-card"
          key={product.number}
          style={{ left: `${product.x}px` }}
        >
          <img alt="" className="new-arrivals-two__continued-image" src={product.image} />
          <p className="new-arrivals-two__continued-name" style={{ width: `${product.nameWidth}px` }}>
            {product.name}
          </p>
        </article>
      ))}

      <article aria-hidden="true" className="new-arrivals-two__continuation-product-07">
        <img alt="" className="new-arrivals-two__continuation-image-07" src={productImage07} />
        <p className="new-arrivals-two__continued-name-07">릴랙스드 코튼 셔츠</p>
        <p className="new-arrivals-two__continuation-essential">ESSENTIAL</p>
        <p className="new-arrivals-two__continuation-pieces">PIECES</p>
        <div className="new-arrivals-two__continuation-title">
          <p>NEW</p>
          <p>ARRIVALS</p>
        </div>
      </article>

      <div className="new-arrivals-two__rail">
        {products.map((product) => (
          <a
            aria-label={`${product.name} 콘셉트 보기`}
            className="new-arrivals-two__card"
            href={`#/collection/product/${product.number}`}
            key={product.number}
            style={{ left: `${product.x}px`, top: `${product.y}px`, width: '352px' }}
          >
            <img alt={product.name} className="new-arrivals-two__image" src={product.image} />
            <p
              className="new-arrivals-two__product-name"
              style={{ top: '481px', width: `${product.nameWidth}px` }}
            >
              {product.name}
            </p>
          </a>
        ))}
      </div>

      <p className="new-arrivals-two__editorial-copy">
        BETWEEN
        <br />
        STRUCTURE AND
        <br />
        MOVEMENT
      </p>

      <a aria-label="View all collection concepts" className="new-arrivals-two__view-all" href="#/collection">
        <span>VIEW ALL</span>
        <img alt="" src={rightArrow} />
      </a>
    </section>
  )
}

export default NewArrivalsTwoSection
