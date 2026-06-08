import { useEffect, useState } from 'react'
import DealList from '../../pages/search/components/DealList'
import './GameDealPanel.css'

function GameDealPanel({
  // 선택한 게임 객체
  selectedGame,
  // 현재 찜목록에 저장된 게임 배열
  wishlistGames,
  // 선택한 게임을 찜목록에 추가하거나 제거하는 함수
  onToggleWishlist,
}) {
  // 선택한 게임의 스토어별 가격 정보 배열
  const [deals, setDeals] = useState([])

/*
deals 배열 예시
  [
    {
      storeID: '1',
      dealID: 'def456',
      price: '11.99',
      retailPrice: '19.99',
      savings: '40.000000',
    }
  ]
*/

  // CheapShark에서 제공하는 스토어 목록
  const [stores, setStores] = useState([])
  // 선택한 게임의 가격 정보를 불러오는 중인지 표시
  const [dealLoading, setDealLoading] = useState(false)
  // 에러 메시지 표시
  const [dealError, setDealError] = useState('')

  // 선택한 게임이 현재 찜목록에 있는지 gameID로 확인
  const isSelectedGameWishlisted = selectedGame
    ? wishlistGames.some(
        (wishlistGame) => wishlistGame.gameID === selectedGame.gameID,
      )
    : false

  // 원본 deals 배열은 바꾸지 않고, 화면에는 가격이 낮은 순서로 표시
  const sortedDeals = [...deals].sort(
    (a, b) => Number(a.price) - Number(b.price),
  )

  // 가격 카드에서 storeID 대신 스토어 이름을 보여주기 위해 목록을 가져옴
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

  // 사용자가 선택한 게임이 바뀌면 해당 게임의 상세 가격 정보를 가져옴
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

  // 아직 게임을 선택하지 않았을 경우 문구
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
            가격 정보 {deals.length}개를 가격순으로 보여줍니다.
          </p>
          <DealList deals={sortedDeals} stores={stores} />
        </>
      )}
    </section>
  )
}

export default GameDealPanel
