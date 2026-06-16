import DealCard from './DealCard'
// priceList : 선택한 게임의 가격 정보
// storeList : 스토어 이름을 찾기 위한 목록
function DealList({ priceList, storeList }) {
  return (
    <div className="deal-list">
      {priceList.map((price) => (
        <DealCard key={price.dealID} price={price} storeList={storeList} />
      ))}
    </div>
  )
}

export default DealList
