# Search API 구현 계획

이 문서는 `Game Sale Finder` 프로젝트에서 다음으로 구현할 검색 기능 작업 순서를 정리한 계획서다.

현재 프로젝트는 검색어를 입력하면 `SearchPage`로 이동하고 입력한 검색어를 화면에 보여주는 단계까지 되어 있다. 다음 작업은 `SearchPage`에서 CheapShark API를 `fetch`로 요청해서 실제 검색 결과를 가져오고, 로딩/에러/결과 없음 처리를 추가한 뒤 카드 형태로 출력하는 것이다.

## 1. 작업 목표

검색 기능의 1차 목표는 아래 흐름을 완성하는 것이다.

```txt
사용자가 검색어 입력
→ 검색 버튼 클릭 또는 Enter 입력
→ SearchPage로 이동
→ CheapShark API에 게임 검색 요청
→ 검색 결과를 state에 저장
→ 로딩, 에러, 결과 없음 상태 처리
→ 검색 결과를 카드 목록으로 출력
```

이 단계에서는 아직 스토어별 가격 비교까지 구현하지 않는다.

가격 비교는 검색 결과 카드 출력이 끝난 뒤 다음 단계에서 진행한다.

## 2. 현재 구현 상태

현재 검색 흐름은 아래와 같다.

```txt
CommonHeader.jsx
→ 검색어 입력
→ handleSubmit 실행
→ onSearch(trimmedKeyword) 호출
→ App.jsx의 handleSearch 실행
→ searchKeyword state 저장
→ currentPage를 'search'로 변경
→ SearchPage.jsx 출력
→ 입력한 검색어만 화면에 표시
```

현재 관련 파일:

```txt
src/App.jsx
src/components/common/CommonHeader.jsx
src/pages/search/SearchPage.jsx
src/pages/search/SearchPage.css
```

현재 `SearchPage.jsx`는 API 요청을 하지 않고 아래 문구만 보여준다.

```txt
실제 CheapShark API 검색 결과는 다음 단계에서 연결합니다.
```

## 3. 1단계: SearchPage에서 API 요청 연결

먼저 `SearchPage.jsx`에 API 요청을 연결한다.

추가할 React Hook:

```jsx
import { useEffect, useState } from 'react'
```

추가할 state:

```jsx
const [games, setGames] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')
```

state 역할:

```txt
games
→ CheapShark API에서 받은 검색 결과 배열

loading
→ API 요청 중인지 표시

error
→ API 요청 실패 메시지 저장
```

사용할 API URL:

```txt
https://www.cheapshark.com/api/1.0/games?title=검색어
```

예상 코드 흐름:

```jsx
useEffect(() => {
  const fetchGames = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(keyword)}`,
      )

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const data = await response.json()
      setGames(data)
    } catch (error) {
      setError('데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
    } finally {
      setLoading(false)
    }
  }

  if (keyword) {
    fetchGames()
  }
}, [keyword])
```

중요한 점:

- `keyword`가 바뀔 때마다 검색 API를 다시 요청한다.
- 검색어를 URL에 넣을 때 `encodeURIComponent(keyword)`를 사용한다.
- API 요청 전에는 `setLoading(true)`를 실행한다.
- 요청이 성공하면 `setGames(data)`로 결과 배열을 저장한다.
- 요청이 실패하면 `setError(...)`로 에러 메시지를 저장한다.
- 성공하든 실패하든 마지막에는 `setLoading(false)`를 실행한다.

처음 구현 확인은 카드 출력까지 하지 말고 아래처럼 결과 개수만 표시한다.

```jsx
<p>검색 결과 {games.length}개를 찾았습니다.</p>
```

이렇게 하면 API 요청이 제대로 되는지 먼저 쉽게 확인할 수 있다.

## 4. 2단계: loading / error / 결과 없음 처리

API 요청 연결 후에는 상태별 화면 처리를 추가한다.

### 로딩 처리

`loading`이 `true`이면 아래 문구를 보여준다.

```txt
불러오는 중입니다...
```

예상 코드:

```jsx
{loading && <p className="loading-message">불러오는 중입니다...</p>}
```

### 에러 처리

`error` 값이 있으면 아래 문구를 보여준다.

```txt
데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
```

예상 코드:

```jsx
{error && <p className="error-message">{error}</p>}
```

### 검색 결과 없음 처리

API 요청이 끝났고, 에러가 없고, 검색 결과가 0개이면 아래 문구를 보여준다.

```txt
검색 결과가 없습니다.
```

예상 조건:

```jsx
{!loading && !error && games.length === 0 && (
  <p className="empty-message">검색 결과가 없습니다.</p>
)}
```

주의:

- 요청 중에는 결과 없음 메시지를 보여주지 않는다.
- 에러가 있을 때도 결과 없음 메시지를 보여주지 않는다.

## 5. 3단계: GameList / GameCard 컴포넌트 분리

검색 결과 배열이 정상적으로 들어오는 것을 확인한 뒤 컴포넌트를 분리한다.

추가할 파일:

```txt
src/components/GameList.jsx
src/components/GameCard.jsx
```

### GameList 역할

`GameList`는 검색 결과 배열을 받아서 `map`으로 `GameCard`를 여러 개 출력한다.

예상 props:

```jsx
function GameList({ games }) {
```

예상 구조:

```jsx
function GameList({ games }) {
  return (
    <div className="game-list">
      {games.map((game) => (
        <GameCard key={game.gameID} game={game} />
      ))}
    </div>
  )
}
```

### GameCard 역할

`GameCard`는 게임 하나의 정보를 카드로 보여준다.

표시할 정보:

```txt
게임 이미지
게임 제목
최저가
```

CheapShark 검색 결과에서 사용할 가능성이 높은 값:

```txt
game.gameID
game.external
game.cheapest
game.thumb
```

예상 props:

```jsx
function GameCard({ game }) {
```

이미지가 없을 때는 기본 텍스트 박스를 보여준다.

예상 조건:

```jsx
{game.thumb ? (
  <img src={game.thumb} alt={game.external} />
) : (
  <div className="game-image-placeholder">이미지 없음</div>
)}
```

가격 표시:

```jsx
<p>최저가: ${game.cheapest}</p>
```

주의:

- 가격은 달러 기준으로 표시한다.
- API 가격과 실제 스토어 가격이 다를 수 있으므로 안내 문구를 추가한다.

안내 문구:

```txt
가격 정보는 CheapShark API 기준이며, 실제 구매 가격은 각 스토어에서 확인해야 합니다.
```

## 6. 4단계: 게임 카드 클릭 준비

검색 결과 카드 출력이 끝나면 다음 단계에서 카드 클릭 기능을 준비한다.

추가할 state:

```jsx
const [selectedGame, setSelectedGame] = useState(null)
```

예상 흐름:

```txt
GameCard 클릭
→ onSelectGame(game) 실행
→ selectedGame state에 저장
→ 선택한 게임 정보 영역 표시
```

이 단계에서는 상세 가격 API 요청까지 바로 붙이지 않아도 된다.

먼저 클릭한 게임 제목이 화면에 표시되는지만 확인한다.

## 7. 5단계: 가격 비교 API 연결은 다음 계획에서 진행

검색 결과 카드 클릭까지 끝나면 다음 계획에서 가격 비교 기능을 구현한다.

다음 단계에서 사용할 API:

```txt
https://www.cheapshark.com/api/1.0/games?id=게임ID
```

예상 다음 작업:

```txt
선택한 게임 ID로 상세 API 요청
→ deals 배열 저장
→ 스토어별 가격 카드 출력
→ 정가 / 할인가 / 할인율 표시
→ 낮은 할인가순 정렬
→ 높은 할인율순 정렬
```

## 8. CSS 작업 계획

검색 결과 카드가 들어가면 `SearchPage.css`에 아래 클래스들을 추가한다.

예상 클래스명:

```txt
search-summary
loading-message
error-message
empty-message
game-list
game-card
game-thumb
game-image-placeholder
game-title
game-price
api-notice
```

CSS 방향:

- 카드 UI를 사용한다.
- 카드 모서리는 `border-radius: 8px` 정도로 유지한다.
- 모바일에서도 카드가 잘 줄어들도록 `grid-template-columns`와 `minmax`를 사용한다.
- 이미지가 없는 경우 레이아웃이 깨지지 않도록 고정 비율 영역을 둔다.

## 9. 확인 방법

개발 서버 실행:

```bash
npm run dev
```

브라우저 주소:

```txt
http://127.0.0.1:5173/
```

확인할 검색어 예시:

```txt
batman
portal
witcher
stardew
```

확인할 내용:

```txt
검색어 입력 후 SearchPage로 이동하는가
API 요청 중 로딩 문구가 보이는가
검색 결과 개수가 표시되는가
검색 결과가 없을 때 결과 없음 문구가 보이는가
네트워크 실패 시 에러 문구가 보이는가
검색 결과가 카드로 출력되는가
이미지가 없는 게임도 화면이 깨지지 않는가
```

## 10. 발표 설명 포인트

검색 기능을 구현한 뒤 발표에서는 아래처럼 설명할 수 있다.

```txt
검색창에서 게임 제목을 입력하고 검색하면 App.jsx의 handleSearch 함수가 실행됩니다.
handleSearch는 검색어를 searchKeyword state에 저장하고 currentPage를 search로 변경합니다.

SearchPage에서는 keyword props를 받아 useEffect로 CheapShark API에 fetch 요청을 보냅니다.
요청이 시작되면 loading state를 true로 바꿔 로딩 메시지를 보여주고,
응답이 성공하면 games state에 검색 결과 배열을 저장합니다.

요청이 실패하면 error state에 에러 메시지를 저장하고,
검색 결과가 없으면 조건부 렌더링으로 "검색 결과가 없습니다." 문구를 보여줍니다.

검색 결과 배열은 map을 사용해 GameList와 GameCard 컴포넌트로 카드 형태로 출력했습니다.
```

## 11. 이번 단계에서 하지 않을 것

이번 검색 API 단계에서 하지 않을 작업:

```txt
가격 비교 API 연결
정렬 기능
찜목록 저장
localStorage 연결
다크모드
React Router 추가
API 키 설정
백엔드 서버 생성
```

이유:

- 검색 결과 출력이 먼저 완성되어야 가격 비교 기능을 안정적으로 연결할 수 있다.
- 과제 범위에 맞게 작은 단위로 구현해야 오류를 찾기 쉽다.
