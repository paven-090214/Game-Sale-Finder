import GameCard from './GameCard'
// 게임 목록 배열과 게임 선택 함수
function GameList({ games, gameClick }) {
  return (
    <div className="game-list">
      {/* 검색된 게임 배열 map으로 반복하여 GameCard로 반환 */}
      {games.map((game) => (
        <GameCard key={game.gameID} game={game} gameClick={gameClick} />
      ))}
    </div>
  )
}

export default GameList
