import { useState } from 'react'
import './CommonHeader.css'

function CommonHeader({
  initialKeyword = '',
  onLogoClick,
  onSearch,
  onWishlistClick,
}) {
  const [keyword, setKeyword] = useState(initialKeyword)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()

    if (trimmedKeyword === '') {
      setErrorMessage('검색어를 입력해 주세요.')
      return
    }

    setErrorMessage('')
    onSearch(trimmedKeyword)
  }

  const handleKeywordChange = (event) => {
    setKeyword(event.target.value)

    if (errorMessage) {
      setErrorMessage('')
    }
  }

  return (
    <header className="common-header">
      <button type="button" className="logo-button" onClick={onLogoClick}>
        Game Sale Finder
      </button>

      <form className="header-search-form" onSubmit={handleSubmit}>
        <label className="search-label" htmlFor="common-header-search">
          게임 검색
        </label>
        <div className="search-row">
          <input
            id="common-header-search"
            className="header-search-input"
            type="search"
            value={keyword}
            onChange={handleKeywordChange}
            placeholder="게임 제목을 입력하세요"
          />
          <button type="submit" className="header-search-button">
            검색
          </button>
        </div>
        {errorMessage && <p className="header-search-error">{errorMessage}</p>}
      </form>

      <button
        type="button"
        className="wishlist-button"
        onClick={onWishlistClick}
      >
        찜목록
      </button>
    </header>
  )
}

export default CommonHeader
