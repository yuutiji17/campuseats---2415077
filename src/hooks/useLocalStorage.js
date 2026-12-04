import { useEffect, useState } from 'react'

function readStorage(key, initialValue) {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch {
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue))

  // The key can change, e.g. 'campuseats-cart-guest' -> 'campuseats-cart-<uid>'
  // when someone logs in. Remember which key `value` was loaded from; if the
  // key is different now, load the value saved under the new key instead.
  const [loadedKey, setLoadedKey] = useState(key)
  if (loadedKey !== key) {
    setLoadedKey(key)
    setValue(readStorage(key, initialValue))
  }

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn(`Could not save "${key}" to localStorage.`, error)
    }
  }, [key, value])

  return [value, setValue]
}
