import { getSeverityColor } from '../utils/scoring';

function TopPriorityCards({ data }) {
  const top3 = data.slice(0, 3);
  const ranks = ['rank-1', 'rank-2', 'rank-3'];
  const rankLabels = ['🔴 #1 CRITICAL', '🟠 #2 URGENT', '🟡 #3 HIGH'];

  return (
    <div className="top-priority-section">
      <div className="section-title">⚠ Top Priority Areas</div>
      <div className="top-priority-grid">
        {top3.map((row, i) => (
          <div key={i} className={`priority-card ${ranks[i]}`}>
            <div className="priority-rank">{rankLabels[i]}</div>
            <div className="priority-location">{row.location}</div>
            <div className="priority-score" style={{ color: getSeverityColor(row.severity_score) }}>
              {row.severity_score}<span style={{ fontSize: 13, color: '#8892a4', marginLeft: 4 }}>pts</span>
            </div>
            <div className="priority-details">
              <span className="detail-badge">👥 {row.number_of_people} people</span>
              <span className="detail-badge">💧 {row.water_level}m</span>
              {+row.medical_emergency === 1 && <span className="detail-badge alert">🚨 Medical</span>}
              {+row.elderly_present === 1 && <span className="detail-badge">👴 Elderly</span>}
              {+row.children_present === 1 && <span className="detail-badge">👶 Children</span>}
            </div>
          </div>
        ))}
        {top3.length === 0 && (
          <div style={{ color: '#4a5568', gridColumn: '1/-1', padding: 20, textAlign: 'center' }}>
            No data yet.
          </div>
        )}
      </div>
    </div>
  );
}
export default TopPriorityCards;
