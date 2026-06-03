import { useEffect, useMemo, useState } from 'react'
import CommonHeader from '../../components/common/CommonHeader'
import DealList from './components/DealList'
import GameList from './components/GameList'
import './SearchPage.css'

function SearchPage({ keyword, onLogoClick, onSearch, onWishlistClick }) {
  // 게임 목록 배열
  const [games, setGames] = useState([])
  // 비동기 처리 로딩 판단 여부
  const [loading, setLoading] = useState(false)
  // API 요청 실패 메시지
  const [error, setError] = useState('')
  // 사용자가 클릭한 게임 정보
  const [selectedGame, setSelectedGame] = useState(null)
  // 선택한 게임의 스토어별 가격 정보 배열
  const [deals, setDeals] = useState([])
  // CheapShark에서 제공하는 스토어 목록
  const [stores, setStores] = useState([])
  // 가격 정보 요청 로딩 판단 여부
  const [dealLoading, setDealLoading] = useState(false)
  // 가격 정보 요청 실패 메시지
  const [dealError, setDealError] = useState('')
  // 선택한 게임 안에서 스토어 가격을 정렬하는 기준 값
  // price는 낮은 할인가순, savings는 높은 할인율순
  const [sortType, setSortType] = useState('price')

  // 게임 선택 함수
  const handleSelectGame = (game) => {
    setSelectedGame(game)
  }

  const sortedDeals = useMemo(() => {
    // deals는 선택한 게임의 상세 API에서 받은 스토어별 가격 정보 배열
    // sortType은 사용자가 선택한 정렬 기준 값
    // deals 또는 sortType이 바뀔 때만 정렬 결과를 다시 계산
    // sort는 reduce처럼 누적값과 현재값을 비교하는 방식이 아니라
    // 배열 안의 두 요소 a, b를 여러 번 비교해서 전체 순서를 맞추는 함수
    const copiedDeals = [...deals]

    if (sortType === 'savings') {
      return copiedDeals.sort((a, b) => Number(b.savings) - Number(a.savings))
    }

    return copiedDeals.sort((a, b) => Number(a.price) - Number(b.price))
  }, [deals, sortType])
  // 페이지가 처음 열릴 때 스토어 목록을 가져옴
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await fetch('https://www.cheapshark.com/api/1.0/stores')

        if (!response.ok) {
          throw new Error('Store API request failed')
        }

        const data = await response.json()
        setStores(data)
      } catch (error) {
        setStores([])
      }
    }

    fetchStores()
  }, [])

  useEffect(() => {
    // 비동기 처리로 데이터 가져오는 함수
    const fetchGames = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(keyword)}`,
        )
        // 응답 실패 확인
        if (!response.ok) {
          throw new Error('API request failed')
        }

        const data = await response.json()
        setGames(data)
        setSelectedGame(null)
        setDeals([])
        setDealError('')
      } catch (error) {
        setError('데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
        setGames([])
        setSelectedGame(null)
        setDeals([])
        setDealError('')
      } finally {
        setLoading(false)
      }
    }
    // 검색어가 비어있을 경우 API 요청을 보낼지 말지 막음
    if (keyword) {
      fetchGames()
    }
  }, [keyword])
  // 유저가 선택한 게임의 상세 정보 불러오는 함수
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
      } catch (error) {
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
          {loading && (
            <p className="loading-message">불러오는 중입니다...</p>
          )}
          {/* 에러 존재시 <P>태그 출력 */}
          {error && <p className="error-message">{error}</p>}
          {!loading && !error && games.length === 0 && (
            <p className="empty-message">검색 결과가 없습니다.</p>
          )}

          {/* 로딩 끝남, 에러 없음, 배열의 크기가 1 이상 -> 검색 결과 존재 */}
          {!loading && !error && games.length > 0 && (
            <>
              <p className="search-summary">
                검색 결과 {games.length}개를 찾았습니다.
              </p>
              <div className="search-results-layout">
                <div className="search-results-main">
                  {/* 게임 배열과, 게임 선택 함수 */}
                  <GameList games={games} onSelectGame={handleSelectGame} />
                </div>

                <aside className="selected-game-sidebar">
                  {selectedGame ? (
                    <section className="selected-game-panel">
                      <h2>선택한 게임</h2>
                      <p className="selected-game-title">
                        {selectedGame.external}
                      </p>
                      <p className="selected-game-price">
                        최저가: ${selectedGame.cheapest}
                      </p>
                      {dealLoading && (
                        <p className="deal-loading-message">
                          가격 정보를 불러오는 중입니다...
                        </p>
                      )}
                      {dealError && (
                        <p className="deal-error-message">{dealError}</p>
                      )}
                      {!dealLoading && !dealError && deals.length === 0 && (
                        <p className="deal-empty-message">
                          가격 정보를 찾을 수 없습니다.
                        </p>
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
                              onChange={(event) =>
                                setSortType(event.target.value)
                              }
                            >
                              <option value="price">낮은 할인가순</option>
                              <option value="savings">높은 할인율순</option>
                            </select>
                          </div>
                          <DealList deals={sortedDeals} stores={stores} />
                        </>
                      )}
                    </section>
                  ) : (
                    <section className="selected-game-panel">
                      <h2>게임 선택</h2>
                      <p className="selected-game-help">
                        게임 카드를 선택하면 가격 정보를 확인할 수 있습니다.
                      </p>
                    </section>
                  )}
                </aside>
              </div>
              <p className="api-notice">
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

export default SearchPage
