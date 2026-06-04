import { useEffect, useMemo, useState } from 'react'
import DealList from '../../pages/search/components/DealList'
import './GameDealPanel.css'

function GameDealPanel({
  selectedGame,
  wishlistGames,
  onToggleWishlist,
}) {
  // 선택한 게임의 스토어별 가격 정보 배열
  const [deals, setDeals] = useState([])
  // CheapShark에서 제공하는 스토어 목록
  const [stores, setStores] = useState([])
  const [dealLoading, setDealLoading] = useState(false)
  const [dealError, setDealError] = useState('')
  // price는 낮은 할인가순, savings는 높은 할인율순
  const [sortType, setSortType] = useState('price')

  // 선택한 게임이 현재 찜목록에 있는지 gameID로 확인한다.
  const isSelectedGameWishlisted = selectedGame
    ? wishlistGames.some(
        (wishlistGame) => wishlistGame.gameID === selectedGame.gameID,
      )
    : false

  // 가격 정보나 정렬 기준이 바뀔 때만 정렬된 배열을 다시 계산한다.
  const sortedDeals = useMemo(() => {
    const copiedDeals = [...deals]

    if (sortType === 'savings') {
      return copiedDeals.sort((a, b) => Number(b.savings) - Number(a.savings))
    }

    return copiedDeals.sort((a, b) => Number(a.price) - Number(b.price))
  }, [deals, sortType])

  // 가격 카드에서 storeID 대신 스토어 이름을 보여주기 위해 목록을 가져온다.
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await fetch('https://www.cheapshark.com/api/1.0/stores')

        if (!response.ok) {
          throw new Error('Store API request failed')
        }

        const data = await response.json()
        setStores(data)
      } catch {
        setStores([])
      }
    }

    fetchStores()
  }, [])

  // 사용자가 선택한 게임이 바뀌면 해당 게임의 상세 가격 정보를 가져온다.
  useEffect(() => {
    const fetchGameDeals = async () => {
      try {
        setDealLoading(true)
        setDealError('')

        const response = await fetch(
          `https://www.cheapshark.com/api/1.0/games?id=${selectedGame.gameID}`,
        )

        if (!response.ok) {
          throw new Error('Deal API request failed')
        }

        const data = await response.json()
        setDeals(data.deals || [])
      } catch {
        setDealError('가격 정보를 불러오지 못했습니다.')
        setDeals([])
      } finally {
        setDealLoading(false)
      }
    }

    if (selectedGame) {
      fetchGameDeals()
    }
  }, [selectedGame])

  if (!selectedGame) {
    return (
      <section className="selected-game-panel">
        <h2>게임 선택</h2>
        <p className="selected-game-help">
          게임 카드를 선택하면 가격 정보를 확인할 수 있습니다.
        </p>
      </section>
    )
  }

  return (
    <section className="selected-game-panel">
      <h2>선택한 게임</h2>
      <p className="selected-game-title">{selectedGame.external}</p>
      <p className="selected-game-price">최저가: ${selectedGame.cheapest}</p>
      <button
        type="button"
        className={`selected-game-wishlist-button ${
          isSelectedGameWishlisted ? 'is-wishlisted' : ''
        }`}
        onClick={() => onToggleWishlist(selectedGame)}
      >
        {isSelectedGameWishlisted ? '찜목록에서 삭제' : '찜목록에 추가'}
      </button>

      {dealLoading && (
        <p className="deal-loading-message">
          가격 정보를 불러오는 중입니다...
        </p>
      )}
      {dealError && <p className="deal-error-message">{dealError}</p>}
      {!dealLoading && !dealError && deals.length === 0 && (
        <p className="deal-empty-message">가격 정보를 찾을 수 없습니다.</p>
      )}
      {!dealLoading && !dealError && deals.length > 0 && (
        <>
          <p className="deal-summary">
            가격 정보 {deals.length}개를 찾았습니다.
          </p>
          <div className="deal-control">
            <label className="sort-label" htmlFor="deal-sort">
              스토어 가격 정렬
            </label>
            <select
              id="deal-sort"
              className="deal-sort-select"
              value={sortType}
              onChange={(event) => setSortType(event.target.value)}
            >
              <option value="price">낮은 할인가순</option>
              <option value="savings">높은 할인율순</option>
            </select>
          </div>
          <DealList deals={sortedDeals} stores={stores} />
        </>
      )}
    </section>
  )
}

export default GameDealPanel
