import CommonHeader from '../../components/common/CommonHeader'
import './WishlistPage.css'

function WishlistPage({
  initialKeyword,
  onLogoClick,
  onSearch,
  onWishlistClick,
}) {
  return (
    <>
      <CommonHeader
        initialKeyword={initialKeyword}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onWishlistClick={onWishlistClick}
      />

      <main className="wishlist-page">
        <section className="page-panel">
          <p className="eyebrow">Wishlist Page</p>
          <h1>찜목록</h1>
          <p>찜한 게임 목록은 다음 단계에서 localStorage로 연결합니다.</p>
        </section>
      </main>
    </>
  )
}

export default WishlistPage
