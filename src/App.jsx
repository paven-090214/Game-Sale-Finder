import { useEffect, useState } from 'react'
import MainPage from './pages/main/MainPage'
import SearchPage from './pages/search/SearchPage'
import WishlistPage from './pages/wishlist/WishlistPage'

const WISHLIST_STORAGE_KEY = 'gameSaleFinderWishlist'

// 아직 이해 안가는 함수
const getInitialWishlistGames = () => {
  try {
    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY)

    if (!savedWishlist) {
      return []
    }

    const parsedWishlist = JSON.parse(savedWishlist)

    if (Array.isArray(parsedWishlist)) {
      return parsedWishlist
    }

    return []
  } catch {
    return []
  }
}

function App() {
  //초기 위치는 main
  const [currentPage, setCurrentPage] = useState('main')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [wishlistGames, setWishlistGames] = useState(getInitialWishlistGames)

  useEffect(() => {
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlistGames),
    )
  }, [wishlistGames])

  const goToMainPage = () => {
    setCurrentPage('main')
  }

  const goToWishlistPage = () => {
    setCurrentPage('wishlist')
  }

  // 게임 검색 함수
  const handleSearch = (keyword) => {
    setSearchKeyword(keyword)
    setCurrentPage('search')
  }
  // 선택한 게임을 찜목록에 추가
  const toggleWishlistGame = (game) => {
    setWishlistGames((prevWishlistGames) => {
      // .some -> 배열 내에서 한 개라도 존재하면 True, 아니라면 Flase 반환
      const isAlreadySaved = prevWishlistGames.some(
        (wishlistGame) => wishlistGame.gameID === game.gameID,
      )

      if (isAlreadySaved) {
        return prevWishlistGames.filter(
          (wishlistGame) => wishlistGame.gameID !== game.gameID,
        )
      }

      const newWishlistGame = {
        gameID: game.gameID,
        external: game.external,
        cheapest: game.cheapest,
        thumb: game.thumb,
      }

      return [...prevWishlistGames, newWishlistGame]
    })
  }

  // 공통 헤더이므로 4개의 프롭스를 넘김, search페이지 이동
  if (currentPage === 'search') {
    return (
      <SearchPage
        keyword={searchKeyword}
        wishlistCount={wishlistGames.length}
        wishlistGames={wishlistGames}
        onToggleWishlist={toggleWishlistGame}
        onLogoClick={goToMainPage}
        onSearch={handleSearch}
        onWishlistClick={goToWishlistPage}
      />
    )
  }
  // ..., wishlist 페이지로 이동
  if (currentPage === 'wishlist') {
    return (
      <WishlistPage
        initialKeyword={searchKeyword}
        wishlistCount={wishlistGames.length}
        wishlistGames={wishlistGames}
        onToggleWishlist={toggleWishlistGame}
        onLogoClick={goToMainPage}
        onSearch={handleSearch}
        onWishlistClick={goToWishlistPage}
      />
    )
  }

  return (
    <MainPage
      initialKeyword={searchKeyword}
      wishlistCount={wishlistGames.length}
      onLogoClick={goToMainPage}
      onSearch={handleSearch}
      onWishlistClick={goToWishlistPage}
    />
  )
}

export default App
