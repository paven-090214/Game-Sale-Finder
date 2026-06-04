import { useEffect, useRef, useState } from 'react'
import './CommonHeader.css'

function CommonHeader({
  initialKeyword = '',
  wishlistCount = 0,
  autoFocusSearch = false,
  onLogoClick,
  onSearch,
  onWishlistClick,
}) {
  const [keyword, setKeyword] = useState(initialKeyword)
  const [errorMessage, setErrorMessage] = useState('')
  const searchInputRef = useRef(null)

  useEffect(() => {
    if (autoFocusSearch) {
      searchInputRef.current?.focus()
    }
  }, [autoFocusSearch])

  // 검색폼이 submit될 경우 실행
  const handleSubmit = (event) => {
    // html에서는 submit되면 페이지를 새로고침하기 때문에 기본 동작을 막음
    event.preventDefault()

    const trimmedKeyword = keyword.trim()
    if (trimmedKeyword === '') {
      setErrorMessage('검색어를 입력해 주세요.')
      return
    }
    // 검색어에 이상이 없을 경우 이름 검색 함수를 실행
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
            ref={searchInputRef}
            value={keyword}
            onChange={handleKeywordChange}
            placeholder="게임 제목을 입력하세요"
          />
          <button type="submit" className="header-search-button">
            검색
          </button>
        </div>
        {/* errorMessage가 있을 때만 에러 문구를 화면에 보여준다. */}
        {errorMessage && <p className="header-search-error">{errorMessage}</p>}
      </form>

      <button
        type="button"
        className="wishlist-button"
        onClick={onWishlistClick}
      >
        찜목록({wishlistCount})
      </button>
    </header>
  )
}

export default CommonHeader
