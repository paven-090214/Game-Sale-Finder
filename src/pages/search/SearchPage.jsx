import { useEffect, useState } from 'react'
import CommonHeader from '../../components/common/CommonHeader'
import GameDealPanel from '../../components/game/GameDealPanel'
import GameList from './components/GameList'
import './SearchPage.css'

function SearchPage({
  // 검색어 값
  keyword,
  // 찜목록 개수
  wishCount,
  // 찜목록 배열
  wishList,
  // 찜목록 추가, 삭제 함수
  wishButtonClick,
  // 로고 클릭
  logoClick,
  // 검색 페이지 이동 함수
  searchClick,
  // 찜목록 이동 함수
  wishPageClick,
}) {
  // 게임 목록 배열
  const [games, setGames] = useState([])
  // 비동기 처리 로딩 판단 여부
  const [loading, setLoading] = useState(false)
  // API 요청 실패 메시지
  const [error, setError] = useState('')
  // 사용자가 클릭한 게임 정보
  const [pickGame, setPickGame] = useState(null)

  // 게임 선택 함수
  const gameClick = (game) => {
    setPickGame(game)
  }

  useEffect(() => {
    // 비동기 처리로 데이터 가져오는 함수
    const getGames = async () => {
      try {
        setLoading(true)
        setError('')

        const res = await fetch(
          `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(keyword)}`,
        )
        // 응답 실패 확인
        if (!res.ok) {
          throw new Error('API request failed')
        }

        const list = await res.json()
        setGames(list)
        setPickGame(null)
      } catch {
        setError('데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
        setGames([])
        setPickGame(null)
      } finally {
        setLoading(false)
      }
    }
    // 검색어가 비어있을 경우 API 요청을 보낼지 말지 막음
    if (keyword) {
      getGames()
    }
  }, [keyword])

  return (
    <>
      <CommonHeader
        firstKeyword={keyword}
        wishCount={wishCount}
        logoClick={logoClick}
        searchClick={searchClick}
        wishPageClick={wishPageClick}
      />

      <main className="search-page">
        <section className="page-panel">
          <h1>검색 결과</h1>
          <p className="search-keyword">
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
                  <GameList games={games} gameClick={gameClick} />
                </div>

                <aside className="selected-game-sidebar">
                  <GameDealPanel
                    pickGame={pickGame}
                    wishList={wishList}
                    wishButtonClick={wishButtonClick}
                  />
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
