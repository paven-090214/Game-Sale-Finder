import { useEffect, useState } from 'react'
import CommonHeader from '../../components/common/CommonHeader'
import SaleDealCard from './components/SaleDealCard'
import './MainPage.css'
// 메인페이지 추천 게임
const exampleGames = [
  'Tekken 8',
  'DJMAX RESPECT V',
  'Elden Ring',
  'Cyberpunk 2077',
  'GUILTY GEAR',
  'Left 4 Dead',
]

function MainPage({
  // 검색 키워드 문자열
  initialKeyword,
  // 찜목록 개수
  wishlistCount,
  // 로고 클릭 함수
  onLogoClick,
  //  검색페이지로 이동 함수
  onSearch,
  // 찜목록 클릭 함수
  onWishlistClick,
}) {
  // 현재 할인중인 게임 배열
  const [saleDeals, setSaleDeals] = useState([])
  //  할인 게임 API 요청 중인지 표시
  const [saleLoading, setSaleLoading] = useState(false)
  // 에러 메세지 표시
  const [saleError, setSaleError] = useState('')
  // 1페이지의 60개의 게임 불러와서 랜덤으로 배열
  useEffect(() => {
    const fetchSaleDeals = async () => {
      try {
        setSaleLoading(true)
        setSaleError('')

        const response = await fetch(
          'https://www.cheapshark.com/api/1.0/deals?onSale=1&pageSize=60',
        )

        if (!response.ok) {
          throw new Error('Sale deals API request failed')
        }

        const data = await response.json()
        const randomDeals = [...data]
          // 0부터 1 미만의 값을 만들고 -0.5로 음수 또는 양수로 바꿔 순서를 섞는다.
          // 섞은 배열에서 앞의 4개만 선택해 메인페이지에 보여준다.
          .sort(() => Math.random() - 0.5)
          .slice(0, 4)

        setSaleDeals(randomDeals)
      } catch {
        setSaleError(
          '할인 게임을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
        )
        setSaleDeals([])
      } finally {
        setSaleLoading(false)
      }
    }

    fetchSaleDeals()
  }, [])

  return (
    <>
      <CommonHeader
        initialKeyword={initialKeyword}
        wishlistCount={wishlistCount}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onWishlistClick={onWishlistClick}
        autoFocusSearch
      />

      <main className="app">
        <section className="main-hero">
          <h1>Game Sale Finder</h1>
          <p className="main-hero-description">
            여러 스토어의 게임 가격을 하나씩 확인하지 말고, CheapShark API에서
            제공하는 PC 게임 스토어 가격 정보를 한곳에서 비교해 보세요.
          </p>
        </section>

        <section className="example-search-section">
          <h2>어떤 게임을 검색할지 고민된다면?</h2>
          <p>아래 게임 제목을 눌러 검색 기능을 체험해 보세요.</p>
          <div className="example-game-list">
            {exampleGames.map((gameTitle) => (
              <button
                key={gameTitle}
                type="button"
                className="example-game-button"
                onClick={() => onSearch(gameTitle)}
              >
                {gameTitle}
              </button>
            ))}
          </div>
        </section>

        <section className="sale-deals-section">
          <div className="section-heading">
            <h2>현재 할인 중인 게임</h2>
          </div>

          {saleLoading && (
            <p className="sale-loading-message">
              현재 할인 중인 게임을 불러오는 중입니다...
            </p>
          )}
          {saleError && <p className="sale-error-message">{saleError}</p>}
          {!saleLoading && !saleError && saleDeals.length === 0 && (
            <p className="sale-empty-message">
              현재 확인할 수 있는 할인 게임이 없습니다.
            </p>
          )}
          {!saleLoading && !saleError && saleDeals.length > 0 && (
            <div className="sale-deal-list">
              {saleDeals.map((deal) => (
                <SaleDealCard key={deal.dealID} deal={deal} />
              ))}
            </div>
          )}
        </section>

        <section className="how-to-section">
          <div className="section-heading">
            <h2>게임 가격을 비교하는 방법</h2>
          </div>

          <div className="how-to-list">
            <article className="how-to-card">
              <span className="how-to-number">01</span>
              <h3>게임 제목 검색</h3>
              <p>상단 검색창에 찾고 싶은 게임 제목을 입력하세요.</p>
            </article>
            <article className="how-to-card">
              <span className="how-to-number">02</span>
              <h3>게임 선택</h3>
              <p>검색 결과에서 가격을 확인할 게임을 선택하세요.</p>
            </article>
            <article className="how-to-card">
              <span className="how-to-number">03</span>
              <h3>가격 비교</h3>
              <p>스토어별 정가, 할인가, 할인율을 비교하세요.</p>
            </article>
          </div>
        </section>

        <p className="main-api-notice">
          가격 정보는 CheapShark API 기준이며, 실제 구매 가격은 각 스토어에서
          확인해야 합니다.
        </p>
      </main>
    </>
  )
}

export default MainPage
