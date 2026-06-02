import { useState } from 'react'
import MainPage from './pages/main/MainPage'
import SearchPage from './pages/search/SearchPage'
import WishlistPage from './pages/wishlist/WishlistPage'

function App() {
  const [currentPage, setCurrentPage] = useState('main')
  const [searchKeyword, setSearchKeyword] = useState('')

  const goToMainPage = () => {
    setCurrentPage('main')
  }

  const goToWishlistPage = () => {
    setCurrentPage('wishlist')
  }

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword)
    setCurrentPage('search')
  }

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
