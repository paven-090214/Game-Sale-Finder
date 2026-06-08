import DealCard from './DealCard'
// deals : 선택한 게임의 가격 정보
// stores : 스토어 이름을 찾기 위한 목록
function DealList({ deals, stores }) {
  return (
    <div className="deal-list">
      {deals.map((deal) => (
        <DealCard key={deal.dealID} deal={deal} stores={stores} />
      ))}
    </div>
  )
}

export default DealList
