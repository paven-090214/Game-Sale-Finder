import { useState } from 'react'
import MainPage from './pages/main/MainPage'
import SearchPage from './pages/search/SearchPage'
import WishlistPage from './pages/wishlist/WishlistPage'

function App() {
  //초기 위치는 main
  const [currentPage, setCurrentPage] = useState('main')
  const [searchKeyword, setSearchKeyword] = useState('')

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

  // 공통 헤더이므로 4개의 프롭스를 넘김, search페이지 이동
  if (currentPage === 'search') {
    return (
      <SearchPage
        keyword={searchKeyword}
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
        onLogoClick={goToMainPage}
        onSearch={handleSearch}
        onWishlistClick={goToWishlistPage}
      />
    )
  }

  return (
    <MainPage
      initialKeyword={searchKeyword}
      onLogoClick={goToMainPage}
      onSearch={handleSearch}
      onWishlistClick={goToWishlistPage}
    />
  )
}

export default App
