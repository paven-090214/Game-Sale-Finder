function WishlistCard({ game, onSelectGame, onToggleWishlist }) {
  return (
    <article className="wishlist-card">
      <button
        type="button"
        className="wishlist-card-select-button"
        onClick={() => onSelectGame(game)}
      >
        {game.thumb ? (
          <img
            className="wishlist-card-thumb"
            src={game.thumb}
            alt={game.external}
          />
        ) : (
          <div className="wishlist-card-image-placeholder">이미지 없음</div>
        )}

        <div className="wishlist-card-content">
          <h2 className="wishlist-card-title">{game.external}</h2>
          <p className="wishlist-card-price">
            저장된 최저가: ${game.cheapest}
          </p>
        </div>
      </button>

      <div className="wishlist-card-actions">
        <button
          type="button"
          className="wishlist-card-delete-button"
          onClick={() => onToggleWishlist(game)}
        >
          찜목록에서 제거
        </button>
      </div>
    </article>
  )
}

export default WishlistCard
