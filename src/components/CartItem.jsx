import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { NOTE_MAX } from '../features.js'

function CartItem({ line }) {
  const { changeQty, removeFromCart, changeNote } = useCart()
  const { user } = useAuth() // Feature 7: notes need an account
  const { item, qty, note } = line
  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button
          type="button"
          disabled={qty <= 1}
          aria-label={`Decrease quantity of ${item.name}`}
          onClick={() => changeQty(item.id, -1)}
        >
          −
        </button>
        <span>{qty}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.name}`}
          onClick={() => changeQty(item.id, 1)}
        >
          +
        </button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button
        type="button"
        className="link danger"
        aria-label={`Remove ${item.name} from cart`}
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
      <div className="cart-note">
        {user ? (
          <>
            <label htmlFor={`note-${item.id}`}>
              Order note for {item.name} (optional)
            </label>
            <textarea
              id={`note-${item.id}`}
              value={note}
              maxLength={NOTE_MAX}
              onChange={(event) => changeNote(item.id, event.target.value)}
              placeholder="For example: no onions or less sugar"
              rows={2}
            />
          </>
        ) : (
          <p className="muted">
            <Link to="/login" state={{ from: '/cart' }}>
              Log in to add notes
            </Link>
          </p>
        )}
      </div>
    </li>
  )
}

export default CartItem
