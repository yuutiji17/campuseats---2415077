// Feature 7: Order notes per item.
// Pure functions: no React, no Firebase, so they are easy to test.

export const NOTE_MAX = 200 // longest note we keep

// Tidy a note before it is saved in the order: remove spaces at the
// start and end, and cut it to NOTE_MAX characters. Missing note -> ''.
export function cleanNote(note) {
  return (note ?? '').trim().slice(0, NOTE_MAX)
}

// Put a note on ONE cart line (by item id). Returns a NEW cart array.
export function setNote(cart, itemId, note) {
  return cart.map((line) =>
    line.item.id === itemId ? { ...line, note } : line,
  )
}

// Turn one cart line into the item saved in the Firestore order.
export function toOrderItem({ item, qty, note }) {
  return {
    itemId: item.id,
    name: item.name,
    price: item.price,
    qty,
    note: cleanNote(note),
  }
}