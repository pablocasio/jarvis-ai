export default function MetricCard({ label, value, suffix = '%', icon }) {
  const safeValue = value ?? '--'

  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <div className="metric-icon">{icon}</div>
      </div>

      <strong>{safeValue}{value !== undefined ? suffix : ''}</strong>

      <div className="bar">
        <div style={{ width: `${Math.min(Number(value || 0), 100)}%` }} />
      </div>
    </article>
  )
}
