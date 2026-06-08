import GameCard from './GameCard'
// 게임 목록 배열과 게임 선택 함수
function GameList({ games, onSelectGame }) {
  return (
    <div className="game-list">
      {/* 검색된 게임 배열 map으로 반복하여 GameCard로 반환 */}
      {games.map((game) => (
        <GameCard key={game.gameID} game={game} onSelectGame={onSelectGame} />
      ))}
    </div>
  )
}

export default GameList
