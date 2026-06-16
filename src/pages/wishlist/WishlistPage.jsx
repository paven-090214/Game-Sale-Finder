import { useMemo, useState } from 'react'
import CommonHeader from '../../components/common/CommonHeader'
import GameDealPanel from '../../components/game/GameDealPanel'
import WishlistCard from './components/WishlistCard'
import './WishlistPage.css'

function WishlistPage({
  // 검색 키워드 문자열
  firstKeyword,
  // 찜목록 개수
  wishCount,
  // 찜목록 게임 배열
  wishList,
  // 찜 추가, 삭제 버튼 함수
  wishButtonClick,
  // 로고 클릭 함수
  logoClick,
  // 검색페이지 이동 함수
  searchClick,
  // 찜목록 이동 함수
  wishPageClick,
}) {
  // 찜목록에서 사용자가 선택한 게임을 따로 관리
  const [pickGame, setPickGame] = useState(null)
  // 찜목록 카드의 정렬 기준을 관리
  const [sortType, setSortType] = useState('name')

  // 원본 wishList 배열은 바꾸지 않고, 화면에 보여줄 순서만 계산
  const showWishList = useMemo(() => {
    const copyList = [...wishList]
    // 가격순이라면 가격순으로 배열 정렬 
    if (sortType === 'price') {
      return copyList.sort(
        (a, b) => Number(a.cheapest) - Number(b.cheapest),
      )
    }
    // 이름순 이라면 이름순으로 배열 정렬
    return copyList.sort((a, b) =>
      // localeCompare() -> 문자열끼리 정렬 순서를 비교하는 함수
      a.external.localeCompare(b.external),
    )
    // select 정렬 바뀔때마다 실행
  }, [wishList, sortType])
  // 선택게임 변경
  const gameClick = (game) => {
    setPickGame(game)
  }
  // 찜목록 추가, 삭제 함수 -> 여기선 삭제만 가능
  const wishDeleteClick = (game) => {
    wishButtonClick(game)

    // 선택한 게임을 찜목록에서 삭제하면 우측 가격 패널도 초기화
    if (pickGame?.gameID === game.gameID) {
      setPickGame(null)
    }
  }

  return (
    <>
      <CommonHeader
        firstKeyword={firstKeyword}
        wishCount={wishCount}
        logoClick={logoClick}
        searchClick={searchClick}
        wishPageClick={wishPageClick}
      />

      <main className="wishlist-page">
        <section className="page-panel">
          <h1>찜목록</h1>
          {wishList.length === 0 && (
            <div className="wishlist-empty">
              <p>찜한 게임이 없습니다.</p>
              <p>검색해서 관심 있는 게임을 찜목록에 추가해 보세요.</p>
            </div>
          )}
          {wishList.length > 0 && (
            <>
              <div className="wishlist-control">
                <label className="wishlist-sort-label" htmlFor="wishlist-sort">
                  정렬 기준
                </label>
                <select
                  id="wishlist-sort"
                  className="wishlist-sort-select"
                  value={sortType}
                  onChange={(event) => setSortType(event.target.value)}
                >
                  <option value="name">이름순</option>
                  <option value="price">가격순</option>
                </select>
              </div>
              <div className="wishlist-results-layout">
                <div className="wishlist-results-main">
                  <div className="wishlist-list">
                    {showWishList.map((game) => (
                      <WishlistCard
                        key={game.gameID}
                        game={game}
                        gameClick={gameClick}
                        wishDeleteClick={wishDeleteClick}
                      />
                    ))}
                  </div>
                </div>

                <aside className="wishlist-selected-sidebar">
                  <GameDealPanel
                    pickGame={pickGame}
                    wishList={wishList}
                    wishButtonClick={wishDeleteClick}
                  />
                </aside>
              </div>
              <p className="wishlist-api-notice">
                가격 정보는 CheapShark API 기준이며, 실제 구매 가격은 각
                스토어에서 확인해야 합니다.
              </p>
            </>
          )}
        </section>
      </main>
    </>
  )
}

export default WishlistPage
