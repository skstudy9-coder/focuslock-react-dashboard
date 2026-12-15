// Props let the same card display different classroom numbers.
function MetricCard({ icon, color, title, value, suffix, suffixClass = 'slash', detail }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${color}`}>{icon}</div>
      <div>
        <span>{title}</span>
        <strong>{value}<span className={suffixClass}>{suffix}</span></strong>
        <small className="neutral">{detail}</small>
      </div>
    </article>
  )
}

export default MetricCard
