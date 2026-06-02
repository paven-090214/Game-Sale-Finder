import CommonHeader from '../../components/common/CommonHeader'
import './SearchPage.css'

function SearchPage({ keyword, onLogoClick, onSearch, onWishlistClick }) {
  return (
    <>
      <CommonHeader
        initialKeyword={keyword}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onWishlistClick={onWishlistClick}
      />

      <main className="search-page">
        <section className="page-panel">
          <p className="eyebrow">Search Page</p>
          <h1>검색 결과</h1>
          <p>
            입력한 검색어: <strong>{keyword}</strong>
          </p>
          <p className="page-note">
            실제 CheapShark API 검색 결과는 다음 단계에서 연결합니다.
          </p>
        </section>
      </main>
    </>
  )
}

export default SearchPage
