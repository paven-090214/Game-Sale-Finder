import DealCard from './DealCard'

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
