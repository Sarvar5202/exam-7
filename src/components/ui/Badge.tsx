// =====================================================
// BADGE — бейдж Hot/Sale/New/Latest
// =====================================================
interface BadgeProps {
  type: 'hot' | 'sale' | 'new' | 'latest' | null | undefined
}

export function Badge({ type }: BadgeProps) {
  if (!type) return null

  const labels: Record<string, string> = {
    hot: 'Hot', sale: 'Sale', new: 'New', latest: 'Latest',
  }

  return (
    <span className={`badge badge-${type}`}>
      {labels[type] ?? type}
    </span>
  )
}
