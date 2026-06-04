import { useMemo, useState } from 'react'
import CommonHeader from '../../components/common/CommonHeader'
import GameDealPanel from '../../components/game/GameDealPanel'
import WishlistCard from './components/WishlistCard'
import './WishlistPage.css'

function WishlistPage({
  initialKeyword,
  wishlistCount,
  wishlistGames,
  onToggleWishlist,
  onLogoClick,
  onSearch,
  onWishlistClick,
}) {
  // 찜목록에서 사용자가 선택한 게임을 따로 관리한다.
  const [selectedGame, setSelectedGame] = useState(null)
  // 찜목록 카드의 정렬 기준을 관리한다.
  const [sortType, setSortType] = useState('name')

  // 원본 wishlistGames 배열은 바꾸지 않고, 화면에 보여줄 순서만 계산한다.
  const sortedWishlistGames = useMemo(() => {
    const copiedGames = [...wishlistGames]

    if (sortType === 'price') {
      return copiedGames.sort(
        (a, b) => Number(a.cheapest) - Number(b.cheapest),
      )
    }

    return copiedGames.sort((a, b) =>
      a.external.localeCompare(b.external),
    )
  }, [wishlistGames, sortType])

  const handleSelectGame = (game) => {
    setSelectedGame(game)
  }

  const handleToggleWishlist = (game) => {
    onToggleWishlist(game)

    // 선택한 게임을 찜목록에서 삭제하면 우측 가격 패널도 초기화한다.
    if (selectedGame?.gameID === game.gameID) {
      setSelectedGame(null)
    }
  }

  return (
    <>
      <CommonHeader
        initialKeyword={initialKeyword}
        wishlistCount={wishlistCount}
        onLogoClick={onLogoClick}
        onSearch={onSearch}
        onWishlistClick={onWishlistClick}
      />

      <main className="wishlist-page">
        <section className="page-panel">
          <p className="eyebrow">Wishlist Page</p>
          <h1>찜목록</h1>
          {wishlistGames.length === 0 && (
            <div className="wishlist-empty">
              <p>찜한 게임이 없습니다.</p>
              <p>검색해서 관심 있는 게임을 찜목록에 추가해 보세요.</p>
            </div>
          )}
          {wishlistGames.length > 0 && (
            <>
              <div className="wishlist-control">
                <label className="wishlist-sort-label" htmlFor="wishlist-sort">
                  찜목록 정렬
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
                    {sortedWishlistGames.map((game) => (
                      <WishlistCard
                        key={game.gameID}
                        game={game}
                        onSelectGame={handleSelectGame}
                        onToggleWishlist={handleToggleWishlist}
                      />
                    ))}
                  </div>
                </div>

                <aside className="wishlist-selected-sidebar">
                  <GameDealPanel
                    selectedGame={selectedGame}
                    wishlistGames={wishlistGames}
                    onToggleWishlist={handleToggleWishlist}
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
