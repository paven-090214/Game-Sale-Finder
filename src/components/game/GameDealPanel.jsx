import { useEffect, useState } from 'react'
import DealList from '../../pages/search/components/DealList'
import './GameDealPanel.css'

function GameDealPanel({
  // 선택한 게임 객체
  pickGame,
  // 현재 찜목록에 저장된 게임 배열
  wishList,
  // 선택한 게임을 찜목록에 추가하거나 제거하는 함수
  wishButtonClick,
}) {
  // 선택한 게임의 스토어별 가격 정보 배열
  const [priceList, setPriceList] = useState([])

/*
priceList 배열 예시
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
  const [storeList, setStoreList] = useState([])
  // 선택한 게임의 가격 정보를 불러오는 중인지 표시
  const [priceLoading, setPriceLoading] = useState(false)
  // 에러 메시지 표시
  const [priceError, setPriceError] = useState('')

  // 선택한 게임이 현재 찜목록에 있는지 gameID로 확인
  const isWished = pickGame
    ? wishList.some(
        (wishGame) => wishGame.gameID === pickGame.gameID,
      )
    : false

  // 원본 priceList 배열은 바꾸지 않고, 화면에는 가격이 낮은 순서로 표시
  const lowPriceList = [...priceList].sort(
    (a, b) => Number(a.price) - Number(b.price),
  )

  // 가격 카드에서 storeID 대신 스토어 이름을 보여주기 위해 목록을 가져옴
  useEffect(() => {
    const getStores = async () => {
      try {
        const res = await fetch('https://www.cheapshark.com/api/1.0/stores')

        if (!res.ok) {
          throw new Error('Store API request failed')
        }

        const list = await res.json()
        setStoreList(list)
      } catch {
        setStoreList([])
      }
    }

    getStores()
  }, [])

  // 사용자가 선택한 게임이 바뀌면 해당 게임의 상세 가격 정보를 가져옴
  useEffect(() => {
    const getGamePrices = async () => {
      try {
        setPriceLoading(true)
        setPriceError('')

        const res = await fetch(
          `https://www.cheapshark.com/api/1.0/games?id=${pickGame.gameID}`,
        )

        if (!res.ok) {
          throw new Error('Deal API request failed')
        }

        const data = await res.json()
        setPriceList(data.deals || [])
      } catch {
        setPriceError('가격 정보를 불러오지 못했습니다.')
        setPriceList([])
      } finally {
        setPriceLoading(false)
      }
    }

    if (pickGame) {
      getGamePrices()
    }
  }, [pickGame])

  // 아직 게임을 선택하지 않았을 경우 문구
  if (!pickGame) {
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
      <p className="selected-game-title">{pickGame.external}</p>
      <p className="selected-game-price">최저가: ${pickGame.cheapest}</p>
      <button
        type="button"
        className={`selected-game-wishlist-button ${
          isWished ? 'is-wishlisted' : ''
        }`}
        onClick={() => wishButtonClick(pickGame)}
      >
        {isWished ? '찜목록에서 삭제' : '찜목록에 추가'}
      </button>

      {priceLoading && (
        <p className="deal-loading-message">
          가격 정보를 불러오는 중입니다...
        </p>
      )}
      {priceError && <p className="deal-error-message">{priceError}</p>}
      {!priceLoading && !priceError && priceList.length === 0 && (
        <p className="deal-empty-message">가격 정보를 찾을 수 없습니다.</p>
      )}
      {!priceLoading && !priceError && priceList.length > 0 && (
        <>
          <p className="deal-summary">
            가격 정보 {priceList.length}개를 가격순으로 보여줍니다.
          </p>
          <DealList priceList={lowPriceList} storeList={storeList} />
        </>
      )}
    </section>
  )
}

export default GameDealPanel
