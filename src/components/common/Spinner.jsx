/** Small loading indicator. Props: label (visually hidden text). */
export default function Spinner({ label = 'Loading' }) {
  return (
    <span className="spinner" role="status" aria-label={label}>
      <span className="spinner-circle" aria-hidden="true" />
    </span>
  )
}
