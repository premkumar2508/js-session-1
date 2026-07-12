// Provide a uniform pill-shaped visual indicator for statuses or roles.
interface BadgeProps { label: string; color: string }

function Badge({ label, color }: BadgeProps) {
  return (
    <span style={{ background: color, color: 'white', padding: '2px 10px', borderRadius: '4px', fontSize: '12px' }}>
      {label}
    </span>
  )
}
export default Badge