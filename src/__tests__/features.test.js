import { describe, it, expect } from 'vitest'
import { cleanNote, setNote, toOrderItem, NOTE_MAX } from '../features.js'

const nasi = { id: 'n1', name: 'Nasi Lemak', price: 7.5 }
const teh = { id: 't1', name: 'Teh Tarik', price: 2.5 }

describe('Feature 7: order notes', () => {
  it('saves the note on the right cart line only', () => {
    const cart = [
      { item: nasi, qty: 1, note: '' },
      { item: teh, qty: 2, note: '' },
    ]
    const updated = setNote(cart, 'n1', 'no sambal')
    expect(updated[0].note).toBe('no sambal')
    expect(updated[1].note).toBe('') // other line untouched
    expect(cart[0].note).toBe('') // original cart not changed
  })

  it('trims a normal note when the order is saved', () => {
    const saved = toOrderItem({ item: nasi, qty: 1, note: '  no sambal  ' })
    expect(saved).toEqual({ itemId: 'n1', name: 'Nasi Lemak', price: 7.5, qty: 1, note: 'no sambal' })
  })

  it('turns a note of only spaces into an empty note', () => {
    expect(cleanNote('     ')).toBe('')
  })

  it('cuts a long note to the maximum length', () => {
    const long = 'a'.repeat(250)
    expect(cleanNote(long)).toHaveLength(NOTE_MAX)
  })

  it('handles a cart line with no note at all', () => {
    expect(cleanNote(undefined)).toBe('')
  })
})