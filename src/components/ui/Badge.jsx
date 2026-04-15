export function Badge({ type }) {
  return <span className={`badge badge-${type}`}>{type}</span>
}
