function MetricCard({ label, value, sub, colorClass, icon }) {
  return (
    <div className={`metric-card ${colorClass}`}>
      <div className="metric-label">{label}</div>
      <div className={`metric-value ${colorClass}`}>{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
      {icon && <span className="metric-icon">{icon}</span>}
    </div>
  );
}
export default MetricCard;
