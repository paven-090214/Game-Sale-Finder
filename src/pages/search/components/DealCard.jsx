function DealCard({ deal, stores }) {
  // API에서 할인율 값이 소수점이 긴 문자열로 오기 때문에, toFixed(0)을 사용해 소수점 없이 표시
  const savings = Number(deal.savings).toFixed(0)
  //stores 배열에서 storeItem.storeID와 deal.storeID가 같은 스토어 객체를 찾음
  const store = stores.find((storeItem) => storeItem.storeID === deal.storeID)
  // 스토어 아이디, 스토어 이름 매핑
  const storeName = store ? store.storeName : `스토어 ID: ${deal.storeID}`

  return (
    <article className="deal-card">
      <h3 className="deal-store">{storeName}</h3>
      <p className="deal-price-row">정가: ${deal.retailPrice}</p>
      <p className="deal-price-row">할인가: ${deal.price}</p>
      <p className="deal-saving">할인율: {savings}%</p>
      <a
        className="deal-link"
        href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
        target="_blank"
        rel="noreferrer"
      >
        스토어 이동
      </a>
    </article>
  )
}

export default DealCard
