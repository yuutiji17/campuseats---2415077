import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
  const active = orders.filter((o) => o.status !== 'Collected') // hide finished orders

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>
      <ul className="cart-list">
        {active.map((order) => {
          // TODO 3 (done): the status AFTER order.status
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]
          return (
            <li key={order.id} className="cart-line">
              <div>
                <p className="cart-name">{order.studentName} · {order.pickupTime}</p>
                {/* Feature 7: one line per item, with its note if the student wrote one */}
{order.items.map((i, index) => (
  <div key={index}>
    <p className="muted">{i.qty}× {i.name}</p>
    {i.note && <p className="muted">Note: {i.note}</p>}
  </div>
))}
              </div>
              <p className="tag">{order.status}</p>
              {next && (
                <button className="btn btn-small" onClick={() => updateOrderStatus(order.id, next)}>
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders