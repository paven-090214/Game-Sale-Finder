import { useContext, useEffect, useState } from 'react'
import { ThemeContext } from './context/ThemeContext'
import MainPage from './pages/main/MainPage'
import SearchPage from './pages/search/SearchPage'
import WishlistPage from './pages/wishlist/WishlistPage'

const WISHLIST_STORAGE_KEY = 'gameSaleFinderWishlist'

// 앱이 처음 켜질 때 localStorage에 저장된 찜목록을 읽어와서 초기 찜목록 상태로 넣어주는 함수
const getWishList = () => {
  try {
    const savedList = localStorage.getItem(WISHLIST_STORAGE_KEY)

    if (!savedList) {
      return []
    }
    // localStorage에서 꺼낸 문자열을 다시 배열 형태로 변경
    const list = JSON.parse(savedList)
    // Array.isArray를 사용하여 list가 배열인지 판단
    if (Array.isArray(list)) {
      return list
    }

    return []
  } catch {
    return []
  }
}

function App() {
  const { isDarkMode } = useContext(ThemeContext)

  //페이지의 이동은 page의 상태값에 따라 결정된다.
  const [page, setPage] = useState('main')
  
  // 사용자가 입력한 게임 이름
  const [searchText, setSearchText] = useState('')
  // 찜목록
  const [wishList, setWishList] = useState(getWishList)
  // 다크모드, 라이트모드 판단
  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode)
  }, [isDarkMode])
  // 찜목록이 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      // localStorage는 문자열만 저장할 수 있기 때문에 JSON.stringify()로 배열을 문자열로 바꿔 저장
      JSON.stringify(wishList),
    )
  }, [wishList])

  // 페이지 이동 함수
  const mainClick = () => {
    setPage('main')
  }

  const wishPageClick = () => {
    setPage('wishlist')
  }

  // SearchPage 이동, keyword 인자값을 넘김
  const searchClick = (keyword) => {
    setSearchText(keyword)
    setPage('search')
  }
  // 선택한 게임을 찜목록에 추가 또는 삭제
  const wishButtonClick = (game) => {
    setWishList((oldList) => {
      // .some -> 배열 내에서 한 개라도 존재하면 True, 아니라면 Flase 반환
      const sameGame = oldList.some(
        // 내가 고른 게임이 이미 찜목록에 있는지 판단
        (savedGame) => savedGame.gameID === game.gameID,
      )
      // 찜목록 제외 트리거 -> 만약 존재한다면 filter로 제외
      if (sameGame) {
        return oldList.filter(
          (savedGame) => savedGame.gameID !== game.gameID,
        )
      }
      // 없다면 새로운 객체 생성
      const addGame = {
        gameID: game.gameID,
        external: game.external,
        cheapest: game.cheapest,
        thumb: game.thumb,
      }
      // 찜목록 배열에 추가
      return [...oldList, addGame]
    })
  }

  // 조건부 렌더링
  if (page === 'search') {
    return (
      <SearchPage
        keyword={searchText}
        wishCount={wishList.length}
        wishList={wishList}
        wishButtonClick={wishButtonClick}
        logoClick={mainClick}
        searchClick={searchClick}
        wishPageClick={wishPageClick}
      />
    )
  }
  
  if (page === 'wishlist') {
    return (
      <WishlistPage
        firstKeyword={searchText}
        wishCount={wishList.length}
        wishList={wishList}
        wishButtonClick={wishButtonClick}
        logoClick={mainClick}
        searchClick={searchClick}
        wishPageClick={wishPageClick}
      />
    )
  }

  return (
    <MainPage
      firstKeyword={searchText}
      wishCount={wishList.length}
      logoClick={mainClick}
      searchClick={searchClick}
      wishPageClick={wishPageClick}
    />
  )
}

export default App
