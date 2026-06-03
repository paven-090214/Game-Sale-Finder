# 기말고사 미니 프로젝트 기획 정리

## 0. 문서 목적

이 문서는 지금까지 인터뷰한 내용을 기준으로 정리한 **기말고사 React 미니 프로젝트 기획서 초안**이다.  
최종 후보는 **CheapShark API를 활용한 PC 게임 할인 가격 비교 앱**으로 잡는다.

---

## 1. 과제 조건 요약

### 1-1. 이번 학기 프로젝트 방향

이번 학기 프로젝트는 **프론트엔드 중심**이다.

- React에서 외부 오픈 API를 요청한다.
- API 응답 데이터를 화면에 출력한다.
- 직접 백엔드 서버를 만들지 않는다.
- DB 저장 기능은 이번 학기 범위가 아니다.
- 로그인/회원가입 기능도 이번 프로젝트에서는 제외하는 것이 안전하다.

즉, 이번 프로젝트의 핵심은 아래 흐름이다.

```txt
사용자 입력 → React 상태 변경 → fetch로 API 요청 → 응답 데이터 저장 → 화면 출력
```

### 1-2. 채점 기준에 맞춰 신경 써야 하는 부분

| 평가 항목 | 준비해야 할 내용 |
|---|---|
| 기능 구현 | 검색, 결과 출력, 가격 비교 등 핵심 기능이 정상 동작해야 함 |
| API 활용 | API 요청, 응답 처리, 로딩 처리, 에러 처리를 보여줘야 함 |
| React 구조 | 컴포넌트 분리, props 전달, state 관리가 보여야 함 |
| UI/UX | 카드 UI, 검색창, 필터, 정렬 등이 보기 좋고 사용하기 쉬워야 함 |
| 코드 품질 | 중복을 줄이고 변수명/컴포넌트명을 이해하기 쉽게 작성해야 함 |
| 문서화 | 기획서, 주석, README를 준비하면 좋음 |
| 발표 | 어떤 Hook을 왜 썼는지, API 흐름을 설명할 수 있어야 함 |

---

## 2. 공부 범위 안에서 사용할 기술

학교 공부 범위를 넘지 않기 위해 아래 기술 위주로 사용한다.

### 사용할 기술

| 기술 | 사용 목적 |
|---|---|
| JSX | React 화면 구성 |
| Component | Header, SearchBar, GameCard 등으로 화면 분리 |
| Props | 부모 컴포넌트에서 자식 컴포넌트로 데이터 전달 |
| useState | 검색어, 검색 결과, 선택한 게임, 로딩, 에러 상태 관리 |
| useEffect | 첫 화면 스토어 목록 불러오기, 선택한 게임의 가격 정보 불러오기 |
| useRef | 검색창 자동 포커스 처리 |
| useMemo | 최저가순/할인율순 정렬 결과 계산 |
| 조건부 렌더링 | 로딩 중, 에러 발생, 결과 없음 상태 출력 |
| map / key | 게임 목록, 가격 목록 반복 출력 |
| fetch / async / await | CheapShark API 요청 |
| CSS | 화면 스타일링 |

### 가능하지만 무리해서 넣지 않아도 되는 기술

| 기술 | 판단 |
|---|---|
| useReducer | 상태가 많아지면 사용 가능하지만, 헷갈리면 useState로 충분함 |
| Custom Hook | API 요청 로직 분리에 좋지만 필수는 아님 |
| useContext | 다크모드 같은 전역 상태에 가능하지만 필수 아님 |
| useCallback | 발표용으로는 가능하지만 필수 아님 |

### 사용하지 않는 것이 안전한 기술

이번 과제에서는 아래 기능은 제외한다.

```txt
React Router
Redux
Zustand
TypeScript
Next.js
백엔드 서버
DB 저장
로그인 / 회원가입
결제 기능
OAuth 로그인
복잡한 차트 라이브러리
무한스크롤
```

---

## 3. 프로젝트 아이디어 후보 비교

| 후보 | 장점 | 단점 | 최종 판단 |
|---|---|---|---|
| 도서 검색 앱 | 안정적이고 기획서 작성 쉬움 | 주제가 평범할 수 있음 | 안전한 후보 |
| 포켓몬 도감 앱 | API가 쉽고 이미지가 잘 나옴 | 많이 쓰이는 주제 | 구현 성공률 높음 |
| 날씨 + 외출 준비 앱 | 수업 예시 흐름과 유사함 | 기능이 단순해 보일 수 있음 | 초보자에게 안전 |
| 관광지 검색 앱 | UI가 예쁘게 나올 수 있음 | API 인증/파라미터가 복잡할 수 있음 | 시간이 있으면 가능 |
| 애니 검색 앱 | 카드 UI 만들기 좋음 | 비공식 API 사용 가능성 있음 | 흥미형 후보 |
| 영화 검색 앱 | 포스터/상세 보기 만들기 좋음 | API 키 관리 필요 가능성 있음 | 무난함 |
| 게임 할인 가격 비교 앱 | 주제가 흥미롭고 API 활용이 잘 보임 | 스토어/가격 데이터 변수 처리 필요 | 최종 추천 |

---

## 4. 최종 추천 프로젝트

## 프로젝트명 후보

```txt
Game Sale Finder
PC 게임 할인 탐색기
게임 최저가 검색기
Cheap Game Finder
```

이 중에서는 **Game Sale Finder** 또는 **PC 게임 할인 탐색기**가 가장 무난하다.

---

## 5. 기획서 초안

## 5-1. 프로젝트명

**Game Sale Finder**  
또는  
**PC 게임 할인 탐색기**

---

## 5-2. 프로젝트 주제

CheapShark API를 활용하여 PC 게임의 할인 가격 정보를 검색하고, 여러 스토어의 가격을 비교할 수 있는 React 웹 애플리케이션을 만든다.

사용자는 게임 제목을 입력하여 게임을 검색할 수 있고, 검색 결과에서 원하는 게임을 선택하면 스토어별 정가, 할인가, 할인율을 확인할 수 있다.

---

## 5-3. 기획 배경 / 목적

PC 게임은 Steam, GOG, Humble Bundle, GreenManGaming 등 여러 스토어에서 판매된다.  
같은 게임이라도 스토어마다 할인율과 판매 가격이 다를 수 있기 때문에 사용자는 가장 저렴한 가격을 찾기 위해 여러 사이트를 직접 확인해야 한다.

이 프로젝트는 여러 스토어의 게임 할인 정보를 한 화면에서 비교할 수 있도록 하여, 사용자가 원하는 게임의 현재 할인 가격을 더 쉽게 확인하도록 돕는 것을 목적으로 한다.

---

## 5-4. 사용 API

### API 이름

CheapShark API

### API 용도

PC 게임의 할인 가격, 정가, 할인가, 할인율, 스토어 정보 등을 가져온다.

### 사용할 데이터 예시

| 데이터 | 설명 |
|---|---|
| title | 게임 제목 |
| gameID | 게임 ID |
| steamAppID | Steam 앱 ID |
| thumb | 게임 썸네일 이미지 |
| storeID | 스토어 ID |
| storeName | 스토어 이름 |
| normalPrice | 정가 |
| salePrice | 할인가 |
| savings | 할인율 |
| dealID | 할인 상세 ID |
| metacriticScore | 메타크리틱 점수, 없을 수 있음 |
| steamRatingPercent | Steam 평가 비율, 없을 수 있음 |

### 사용할 API 주소 예시

```txt
게임 검색:
https://www.cheapshark.com/api/1.0/games?title=검색어

스토어 목록:
https://www.cheapshark.com/api/1.0/stores

특정 게임 가격 정보:
https://www.cheapshark.com/api/1.0/games?id=게임ID

할인 상세 이동:
https://www.cheapshark.com/redirect?dealID=dealID
```

주의할 점은 API에서 제공하는 스토어 목록은 변경될 수 있으므로, 특정 스토어를 고정해서 설명하기보다 **CheapShark API에서 제공하는 PC 게임 스토어**라고 표현하는 것이 안전하다.

---

## 5-5. 화면 구성

### 메인 화면

- 프로젝트 제목
- 간단한 설명 문구
- 게임 검색창
- 검색 버튼

### 검색 결과 영역

- 게임 썸네일
- 게임 제목
- Steam App ID 또는 게임 ID
- 게임 선택 버튼

### 가격 비교 영역

- 선택한 게임 이름
- 스토어별 가격 카드
- 정가
- 할인가
- 할인율
- 스토어 이름
- 구매 페이지로 이동 버튼

### 상태 표시 영역

- 로딩 중 메시지
- 에러 메시지
- 검색 결과 없음 메시지

### 필터 / 정렬 영역

- 최저가순 정렬
- 할인율 높은순 정렬
- 스토어 필터

---

## 5-6. 데이터 흐름

```txt
1. 사용자가 검색창에 게임 제목을 입력한다.
2. 검색 버튼을 클릭한다.
3. React에서 검색어 상태를 확인한다.
4. fetch로 CheapShark 게임 검색 API를 요청한다.
5. 요청 중에는 loading 상태를 true로 바꾼다.
6. API 응답을 받으면 games 상태에 저장한다.
7. games 배열을 map으로 반복하여 GameCard를 출력한다.
8. 사용자가 GameCard를 클릭한다.
9. 선택한 게임 ID로 상세 가격 API를 요청한다.
10. 응답받은 가격 정보를 deals 상태에 저장한다.
11. DealCard를 통해 스토어별 가격 정보를 출력한다.
12. 에러가 발생하면 error 상태에 메시지를 저장하고 화면에 출력한다.
```

---

## 5-7. 컴포넌트 구조


```txt
src/
 ├─ App.jsx
 ├─ index.css
 ├─ main.jsx
 ├─ components/
 │   └─ common/
 │       ├─ CommonHeader.css
 │       └─ CommonHeader.jsx
 └─ pages/
     ├─ main/
     │   ├─ MainPage.css
     │   └─ MainPage.jsx
     ├─ search/
     │   ├─ SearchPage.css
     │   └─ SearchPage.jsx
     └─ wishlist/
         ├─ WishlistPage.css
         └─ WishlistPage.jsx
```

### 컴포넌트 역할

| 컴포넌트 | 역할 |
|---|---|
| App | 전체 상태 관리, API 요청 함수 관리 |
| Header | 앱 제목과 설명 표시 |
| SearchBar | 검색어 입력, 검색 버튼 |
| GameList | 검색 결과 목록 출력 |
| GameCard | 게임 하나의 정보 표시 |
| DealList | 선택한 게임의 가격 목록 출력 |
| DealCard | 스토어별 가격 정보 카드 표시 |
| StoreFilter | 스토어 필터 선택 |
| Loading | 로딩 중 메시지 표시 |
| ErrorMessage | 에러 메시지 표시 |
| useCheapShark | API 요청 로직 분리, 선택 사항 |

---

## 5-8. 기대 결과 및 추가 예정 기능

### 기대 결과

완성 후 사용자는 게임 제목을 검색하여 여러 PC 게임 스토어의 가격 정보를 한눈에 비교할 수 있다.  
React의 상태 관리와 API 요청 흐름을 활용하여 실제 데이터를 가져오고, 로딩/에러/결과 없음 상태를 처리하는 웹 애플리케이션이 된다.

### 추가 예정 기능

시간이 남으면 아래 기능을 추가할 수 있다.

```txt
최근 검색어 저장
즐겨찾기 기능
스토어별 필터
할인율 높은순 정렬
최저가순 정렬
다크모드
검색창 자동 포커스
```

단, DB나 로그인 없이 구현해야 하므로 즐겨찾기나 최근 검색어는 localStorage 정도로만 처리하거나, 시간이 부족하면 제외한다.

---

## 5-9. 참고 자료

```txt
React 공식 문서
https://ko.react.dev/

CheapShark API 문서
https://apidocs.cheapshark.com/

CheapShark 사이트
https://www.cheapshark.com/

학교 공부 범위
https://my-website-bsn.pages.dev/subject1/intro/
```

---

## 5-10. 느낀점 초안

이번 프로젝트를 통해 React에서 배운 useState, useEffect, props, map, 조건부 렌더링을 실제 API 프로젝트에 적용해 볼 수 있었다.  
특히 API 요청 중 로딩 상태를 보여주고, 요청 실패 시 에러 메시지를 출력하는 과정에서 실제 웹 서비스가 데이터를 다루는 흐름을 이해할 수 있었다.

또한 게임 가격 데이터는 스토어마다 상품명, 할인율, 정가, 할인가가 다를 수 있기 때문에 API 응답 데이터를 그대로 화면에 출력하는 것뿐만 아니라, 사용자에게 이해하기 쉽게 정리해서 보여주는 UI가 중요하다는 점을 느꼈다.

---

## 6. 핵심 기능 범위

### 필수 기능

```txt
1. 게임 제목 검색
2. API 요청 처리
3. 검색 결과 목록 출력
4. 게임 선택
5. 선택한 게임의 스토어별 가격 비교
6. 정가 / 할인가 / 할인율 표시
7. 로딩 처리
8. 에러 처리
9. 검색 결과 없음 처리
10. 컴포넌트 분리
```

### 선택 기능

```txt
1. 최저가순 정렬
2. 할인율 높은순 정렬
3. 스토어 필터
4. 검색창 자동 포커스
5. 최근 검색어
6. 즐겨찾기
7. 다크모드
```

---

## 7. 사용할 Hook 정리

| Hook | 사용할 위치 | 역할 |
|---|---|---|
| useState | App.jsx | games, deals, loading, error, selectedGame 상태 관리 |
| useState | SearchBar.jsx | input 검색어 관리 |
| useEffect | App.jsx | 스토어 목록 불러오기, 선택 게임 변경 시 가격 정보 요청 |
| useRef | SearchBar.jsx | 검색창 자동 포커스 |
| useMemo | DealList.jsx | 가격 목록 정렬 결과 계산 |
| useReducer | 선택 사항 | 상태가 복잡해질 경우 API 요청 상태 관리 |
| Custom Hook | 선택 사항 | useCheapShark로 API 요청 로직 분리 |

---

## 8. 주요 state 설계

```jsx
const [keyword, setKeyword] = useState('');
const [games, setGames] = useState([]);
const [selectedGame, setSelectedGame] = useState(null);
const [deals, setDeals] = useState([]);
const [stores, setStores] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
const [sortType, setSortType] = useState('price');
const [storeFilter, setStoreFilter] = useState('all');
```

---

## 9. 제작 중 발생할 수 있는 문제점과 해결 방법

| 문제점 | 설명 | 해결 방법 |
|---|---|---|
| 원하는 스토어가 없을 수 있음 | Epic Games 등 특정 스토어가 API에 항상 있다고 보장할 수 없음 | 스토어 목록 API에서 받은 스토어만 화면에 표시 |
| 가격 통화 문제 | 가격이 원화가 아니라 USD 기준일 수 있음 | `$` 표시를 사용하고 원화 환산은 하지 않음 |
| 같은 게임의 여러 버전 | 일반판, 디럭스판, DLC, 번들이 같이 나올 수 있음 | API에서 받은 상품명을 그대로 표시 |
| 이미지 없음 | 썸네일이 없거나 깨질 수 있음 | 기본 이미지 또는 이미지 없음 표시 |
| 검색 결과 없음 | 잘못된 검색어 입력 시 결과가 없을 수 있음 | `검색 결과가 없습니다` 메시지 출력 |
| API 요청 실패 | 네트워크 오류, API 응답 오류 가능 | try/catch로 error 상태 처리 |
| 요청 과다 | 입력할 때마다 요청하면 너무 많아짐 | 버튼 클릭 또는 Enter 입력 시에만 검색 |
| 가격 정확도 | 실제 스토어 가격과 차이가 있을 수 있음 | `실제 가격은 스토어에서 확인` 안내 문구 표시 |
| 스토어 ID 매칭 | deal 데이터에는 storeID만 있고 이름이 없을 수 있음 | stores API로 storeID와 storeName 매칭 |
| 정렬 기준 애매함 | 최저가/할인율 중 기준이 필요함 | 기본 최저가순, 선택적으로 할인율순 제공 |

---

## 10. UI 구성 초안

```txt
┌────────────────────────────────────────────┐
│ Game Sale Finder                           │
│ PC 게임 할인 가격을 한 번에 비교해보세요. │
├────────────────────────────────────────────┤
│ [게임 제목 입력] [검색]                    │
├────────────────────────────────────────────┤
│ 검색 결과                                  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ │ 썸네일   │ │ 썸네일   │ │ 썸네일   │     │
│ │ 게임명   │ │ 게임명   │ │ 게임명   │     │
│ │ 선택     │ │ 선택     │ │ 선택     │     │
│ └──────────┘ └──────────┘ └──────────┘     │
├────────────────────────────────────────────┤
│ 선택한 게임 가격 비교                      │
│ [최저가순] [할인율순] [스토어 필터]        │
│ ┌──────────────────────────────────────┐   │
│ │ Steam / 정가 $59.99 / 할인가 $29.99 │   │
│ │ 할인율 50% / 스토어 이동            │   │
│ └──────────────────────────────────────┘   │
└────────────────────────────────────────────┘
```

---

## 11. 구현 순서

```txt
1. Vite React 프로젝트 생성
2. 기본 폴더 구조 만들기
3. Header, SearchBar 컴포넌트 작성
4. useState로 검색어 상태 관리
5. 검색 버튼 클릭 시 games API 요청
6. GameList, GameCard로 검색 결과 출력
7. 게임 카드 클릭 시 selectedGame 저장
8. selectedGame의 gameID로 상세 가격 API 요청
9. DealList, DealCard로 가격 비교 결과 출력
10. loading, error, 결과 없음 조건부 렌더링 추가
11. stores API로 스토어 이름 매칭
12. useMemo로 정렬 기능 추가
13. useRef로 검색창 포커스 추가
14. CSS로 카드 UI 정리
15. README와 기획서 정리
16. GitHub 업로드
17. src 폴더와 기획서 압축 제출
```

---

## 12. 발표 때 설명할 핵심 문장

```txt
이번 프로젝트는 React에서 배운 useState, useEffect, props, map, 조건부 렌더링을 활용했습니다.

사용자가 게임명을 검색하면 fetch와 async/await를 이용해 CheapShark API에 요청을 보내고, 응답받은 데이터를 state에 저장한 뒤 카드 형태로 출력했습니다.

API 요청 중에는 loading 상태를 이용해 로딩 메시지를 보여주고, 요청 실패 시에는 error 상태를 이용해 에러 메시지를 출력했습니다.

검색 결과는 map을 이용해 반복 출력했고, 각 게임 카드는 GameCard 컴포넌트로 분리했습니다.

선택한 게임의 가격 정보는 DealCard 컴포넌트로 나누어 스토어별 정가, 할인가, 할인율을 보여주도록 구성했습니다.
```

---

## 13. Codex에게 줄 작업 지시 예시

아래 문장은 Codex에게 그대로 줄 수 있는 작업 지시 예시다.

```txt
Vite React 프로젝트 기준으로 기말고사 미니 프로젝트를 만들 거야.
주제는 CheapShark API를 활용한 PC 게임 할인 가격 비교 앱이야.

공부 범위를 넘으면 안 돼.
React Router, Redux, 백엔드, DB, 로그인은 쓰지 말고,
useState, useEffect, useRef, useMemo, props, map, 조건부 렌더링, fetch 중심으로만 구현해줘.

필수 기능은 게임 제목 검색, 검색 결과 카드 출력, 게임 선택, 선택한 게임의 스토어별 가격 비교, 로딩 처리, 에러 처리, 검색 결과 없음 처리야.

컴포넌트는 Header, SearchBar, GameList, GameCard, DealList, DealCard, Loading, ErrorMessage 정도로 분리해줘.

먼저 파일 구조와 구현 계획을 설명하고, 그 다음 코드 작업을 진행해줘.
```

---

## 14. 최종 결론

현재 조건에서 가장 적합한 프로젝트는 **CheapShark API를 활용한 PC 게임 할인 가격 비교 앱**이다.

이 프로젝트는 다음 이유로 기말고사 과제에 적합하다.

```txt
1. 외부 API 활용이 확실하게 보인다.
2. 검색 → API 요청 → 결과 출력 흐름이 명확하다.
3. 로딩/에러/결과 없음 처리를 넣기 좋다.
4. 컴포넌트 분리가 자연스럽다.
5. useState, useEffect, useRef, useMemo 등 배운 Hook을 활용할 수 있다.
6. 백엔드나 DB 없이 프론트엔드 중심으로 완성 가능하다.
7. 게임 가격 비교라는 목적이 분명해서 발표하기 쉽다.
```

최종 주제 문장은 아래처럼 쓰는 것이 안전하다.

> CheapShark API를 활용하여 PC 게임의 할인 가격 정보를 검색하고, 여러 스토어의 가격을 비교할 수 있는 React 기반 웹 애플리케이션

