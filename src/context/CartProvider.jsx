import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { setNote } from '../features.js'

// Owns the cart and past orders, and shares them with every page.
// Each user gets their own saved cart (with its notes) and orders, because
// the storage key ends in their user id. Guests share one "guest" cart.
function CartProvider({ children }) {
  const { user } = useAuth()
  const owner = user ? user.uid : 'guest'
  const [cart, setCart] = useLocalStorage(`campuseats-cart-${owner}`, [])

  // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback(
    (item) => {
      if (!item.available) return
      setCart((previousCart) => {
        const existingItem = previousCart.find(
          (entry) => entry.item.id === item.id,
        )
        return existingItem
          ? previousCart.map((entry) =>
              entry.item.id === item.id
                ? { ...entry, qty: entry.qty + 1 }
                : entry,
            )
          : [...previousCart, { item, qty: 1, note: '' }]
      })
    },
    [setCart],
  )

  const changeQty = useCallback(
    (id, delta) => {
      if (delta !== -1 && delta !== 1) return
      setCart((previousCart) =>
        previousCart.map((line) =>
          line.item.id === id
            ? { ...line, qty: Math.max(1, line.qty + delta) }
            : line,
        ),
      )
    },
    [setCart],
  )

  const changeNote = useCallback(
    (id, note) => {
      setCart((previousCart) => setNote(previousCart, id, note))
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (id) => {
      setCart((previousCart) =>
        previousCart.filter((line) => line.item.id !== id),
      )
    },
    [setCart],
  )

  // TODO 1 (lab): clearCart with useCallback
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // useMemo: a new value object only when the cart (or a function) changes.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0,
    )
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      changeNote,
      removeFromCart,
      clearCart,
    }
  }, [cart, addToCart, changeQty, changeNote, removeFromCart, clearCart])

  return <CartContext value={value}>{children}</CartContext>
}

export default CartProvider