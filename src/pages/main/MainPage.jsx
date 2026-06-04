import CommonHeader from '../../components/common/CommonHeader'
import './MainPage.css'

const exampleGames = [
  'Tekken 8',
  'DJMAX RESPECT V',
  'Elden Ring',
  'Cyberpunk 2077',
  'GUILTY GEAR',
  'Left 4 Dead',
]

function MainPage({
  initialKeyword,
  wishlistCount,
  onLogoClick,
  onSearch,
  onWishlistClick,
}) {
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
          <p className="eyebrow">CheapShark API Project</p>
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

        <section className="how-to-section">
          <div className="section-heading">
            <p className="eyebrow">How to Use</p>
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
