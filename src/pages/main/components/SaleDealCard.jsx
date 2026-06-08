function SaleDealCard({ deal }) {
  // 게임의 할인율
  const savings = Number(deal.savings).toFixed(0)

  return (
    <article className="sale-deal-card">
      {deal.thumb ? (
        <img className="sale-deal-thumb" src={deal.thumb} alt={deal.title} />
      ) : (
        <div className="sale-deal-image-placeholder">이미지 없음</div>
      )}

      <div className="sale-deal-content">
        <h3 className="sale-deal-title">{deal.title}</h3>
        <p className="sale-deal-normal-price">정가: ${deal.normalPrice}</p>
        <p className="sale-deal-sale-price">할인가: ${deal.salePrice}</p>
        <p className="sale-deal-saving">할인율: {savings}%</p>
        <a
          className="sale-deal-link"
          href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
          target="_blank"
          rel="noreferrer"
        >
          스토어 이동
        </a>
      </div>
    </article>
  )
}

export default SaleDealCard
