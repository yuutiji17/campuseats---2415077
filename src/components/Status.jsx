// Small components for the loading and error states of fetched data.
// `message` is optional: without it, the text stays "Loading vendors…".
export function Loading({ message = 'Loading vendors…' }) {
  return (
    <p className="muted" role="status">
      {message}
    </p>
  )
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="card error" role="alert">
      <p>Could not load vendors: {message}</p>
      <button type="button" className="btn" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}
