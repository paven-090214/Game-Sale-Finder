import CommonHeader from '../../components/common/CommonHeader'
import './MainPage.css'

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
      />

      <main className="app">
        <section className="app-header">
          <p className="eyebrow">CheapShark API Project</p>
          <h1>Game Sale Finder</h1>
          <p>
            CheapShark API에서 제공하는 PC 게임 스토어 가격 정보를 검색하고
            비교하는 React 앱입니다.
          </p>
        </section>

        <section className="placeholder">
          <h2>프로젝트 기본 코드 정리 완료</h2>
          <p>이제 검색창, 결과 카드, 가격 비교 카드 컴포넌트를 만들면 됩니다.</p>
        </section>
      </main>
    </>
  )
}

export default MainPage
