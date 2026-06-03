import GameCard from './GameCard'

function GameList({ games, onSelectGame }) {
  return (
    <div className="game-list">
      {games.map((game) => (
        <GameCard key={game.gameID} game={game} onSelectGame={onSelectGame} />
      ))}
    </div>
  )
}

export default GameList
