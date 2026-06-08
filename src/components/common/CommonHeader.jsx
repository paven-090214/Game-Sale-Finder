import { useContext, useEffect, useRef, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext'
import './CommonHeader.css'

function CommonHeader({
  // 초기 검색 키워드
  initialKeyword = '',
  // 찜목록 개수
  wishlistCount = 0,
  // 검색창에 자동 포커스
  autoFocusSearch = false,
  // 로고 클릭 함수
  onLogoClick,
  // 검색 함수
  onSearch,
  // 찜목록 이동 함수
  onWishlistClick,
}) {
  // 다크모드의 상태값을 가져옴
  const { isDarkMode, toggleDarkMode } = useContext(ThemeContext)

  // 검색창 입력값 상태
  const [keyword, setKeyword] = useState(initialKeyword)
  // 에러 메세지
  const [errorMessage, setErrorMessage] = useState('')
  // 자동 포커스
  const searchInputRef = useRef(null)
  // autoFocusSearch가 true인 페이지에서는 렌더링 후 검색창에 자동 포커스를 줌
  // 현재는 메인페이지에서만 전달함
  useEffect(() => {
    // searchInputRef.current에 input요소가 들어감
    if (autoFocusSearch) {
      searchInputRef.current?.focus()
    }
  }, [autoFocusSearch])

  // 검색폼이 submit될 경우 실행
  const handleSubmit = (event) => {

    // html에서는 submit되면 페이지를 새로고침하기 때문에 기본 동작을 막음
    event.preventDefault()

    // 문자게 공백이 들어가는 상황을 막음
    const trimmedKeyword = keyword.trim()
    if (trimmedKeyword === '') {
      // 에러메세지 출력
      setErrorMessage('검색어를 입력해 주세요.')
      return
    }
    // 검색어에 이상이 없을 경우 이름 검색 함수를 실행
    setErrorMessage('')
    onSearch(trimmedKeyword)
  }
  // 검색어 변경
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
            // input을 ref에 연결해달라고 표시 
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

      <div className="header-action-buttons">
        <button
          type="button"
          className="theme-toggle-button"
          onClick={toggleDarkMode}
          aria-pressed={isDarkMode}
        >
          {isDarkMode ? '라이트 모드' : '다크 모드'}
        </button>
        <button
          type="button"
          className="wishlist-button"
          onClick={onWishlistClick}
        >
          찜목록({wishlistCount})
        </button>
      </div>
    </header>
  )
}

export default CommonHeader
