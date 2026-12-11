import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  // Turn the deps array into one string, so the effect can depend on it.
  const key = JSON.stringify(deps)

  // Remember WHICH deps the data belongs to. If they do not match the
  // current deps, the new data has not arrived yet, so we are loading.
  // This way we never call setState directly inside the effect.
  const [result, setResult] = useState({ key: null, data: undefined, error: null })

  useEffect(() => {
    const args = JSON.parse(key)
    if (args.some((d) => d == null)) return // wait until e.g. user.uid exists
    const unsubscribe = subscribe(
      ...args,
      (value) => setResult({ key, data: value, error: null }),
      (err) => setResult({ key, data: undefined, error: err.message }),
    )
    return unsubscribe
  }, [subscribe, key])

  const loading = result.key !== key
  const data = loading || result.error ? initial : result.data
  return { data, loading, error: loading ? null : result.error }
}
