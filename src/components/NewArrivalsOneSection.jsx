import productImage01 from '../assets/images/new-arrivals-1/IMG_PRODUCT_01.png'
import productImage02 from '../assets/images/new-arrivals-1/IMG_PRODUCT_02.png'
import productImage03 from '../assets/images/new-arrivals-1/IMG_PRODUCT_03.png'
import productImage04 from '../assets/images/new-arrivals-1/IMG_PRODUCT_04.png'
import productImage05 from '../assets/images/new-arrivals-1/IMG_PRODUCT_05.png'
import productImage06 from '../assets/images/new-arrivals-1/IMG_PRODUCT_06.png'
import productImage07 from '../assets/images/new-arrivals-1/IMG_PRODUCT_07.png'

const products = [
  {
    number: '01',
    image: productImage01,
    name: '체크 오버사이즈 블레이저',
    x: 40,
    y: 172,
    width: 352,
    imageHeight: 481,
    nameWidth: 240,
  },
  {
    number: '02',
    image: productImage02,
    name: '플리츠 미디 스커트',
    x: 784,
    y: 172,
    width: 352,
    imageHeight: 481,
    nameWidth: 178,
  },
  {
    number: '03',
    image: productImage03,
    name: '파인 니트 폴로 탑',
    x: 1155,
    y: 172,
    width: 352,
    imageHeight: 481,
    nameWidth: 163,
  },
  {
    number: '04',
    image: productImage04,
    name: '스컬프티드 숄더백',
    x: 1526,
    y: 172,
    width: 352,
    imageHeight: 481,
    nameWidth: 172,
  },
  {
    number: '05',
    image: productImage05,
    name: '와이드 테일러드 팬츠',
    x: 412,
    y: 805,
    width: 352,
    imageHeight: 481,
    nameWidth: 199,
  },
  {
    number: '06',
    image: productImage06,
    name: '드레이프 미디 드레스',
    x: 784,
    y: 805,
    width: 352,
    imageHeight: 481,
    nameWidth: 199,
  },
  {
    number: '07',
    image: productImage07,
    name: '릴랙스드 코튼 셔츠',
    x: 1155,
    y: 805,
    width: 725,
    imageHeight: 1015,
    nameWidth: 282,
    large: true,
  },
]

function NewArrivalsOneSection() {
  return (
    <section aria-label="New arrivals" className="new-arrivals-one">
      <div className="new-arrivals-one__rail">
        {products.map((product) => (
          <a
            aria-label={`${product.name} 콘셉트 보기`}
            className={`new-arrivals-one__card${product.large ? ' new-arrivals-one__card--large' : ''}`}
            href={`#/collection/product/${product.number}`}
            key={product.number}
            style={{
              left: `${product.x}px`,
              top: `${product.y}px`,
              width: `${product.width}px`,
            }}
          >
            <img
              alt={product.name}
              className="new-arrivals-one__image"
              height={product.imageHeight}
              src={product.image}
              width={product.width}
            />
            <p
              className="new-arrivals-one__product-name"
              style={{ width: `${product.nameWidth}px` }}
            >
              {product.name}
            </p>
          </a>
        ))}
      </div>

      <div aria-label="New arrivals" className="new-arrivals-one__editorial-title">
        <p className="new-arrivals-one__editorial-line">NEW</p>
        <p className="new-arrivals-one__editorial-line">ARRIVALS</p>
      </div>

      <p className="new-arrivals-one__essential">ESSENTIAL</p>
      <p className="new-arrivals-one__pieces">PIECES</p>
    </section>
  )
}

export default NewArrivalsOneSection
