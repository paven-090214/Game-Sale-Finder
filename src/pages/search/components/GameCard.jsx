// 게임 객체와 게임 선택 함수
function GameCard({ game, onSelectGame }) {
  return (
    <button
      type="button"
      className="game-card"
      onClick={() => onSelectGame(game)}
    >
      {game.thumb ? (
        <img className="game-thumb" src={game.thumb} alt={game.external} />
      ) : (
        <div className="game-image-placeholder">이미지 없음</div>
      )}

      <div className="game-card-content">
        <h2 className="game-title">{game.external}</h2>
        <p className="game-price">최저가: ${game.cheapest}</p>
      </div>
    </button>
  )
}

export default GameCard

/* 
사용 값 의미
  gameID
  → CheapShark 내부 게임 ID
  → 나중에 상세 가격 API 요청할 때 사용

  external
  → 화면에 보여줄 게임 제목

  cheapest
  → CheapShark 기준 현재 최저가
  → 문자열 형태로 올 수 있음, 예: '4.99'

  thumb
  → 게임 썸네일 이미지 주소
  → 없을 수도 있어서 이미지 없음 처리를 해둠
*/
