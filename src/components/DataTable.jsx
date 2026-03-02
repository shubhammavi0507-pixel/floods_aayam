import { getSeverityLabel, getSeverityColor } from '../utils/scoring';

function DataTable({ data }) {
  if (!data || data.length === 0) return null;
  return (
    <div className="table-section">
      <div className="table-header">
        <h3>📋 All Distress Reports — Sorted by Severity</h3>
        <span className="table-count">{data.length} records</span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th><th>Location</th><th>People</th><th>Injury</th>
              <th>Water (m)</th><th>Medical</th><th>Elderly</th>
              <th>Children</th><th>Food</th><th>Hours</th><th>Score</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => {
              const label = getSeverityLabel(row.severity_score);
              const rowClass = label === 'CRITICAL' ? 'row-critical' : label === 'HIGH' ? 'row-high' : '';
              return (
                <tr key={i} className={rowClass}>
                  <td style={{ color: '#4a5568', fontFamily: 'monospace' }}>{i + 1}</td>
                  <td className="td-location">{row.location}</td>
                  <td>{row.number_of_people}</td>
                  <td>{row.injury_severity}/5</td>
                  <td>{row.water_level}</td>
                  <td>{+row.medical_emergency === 1 ? '🚨 Yes' : 'No'}</td>
                  <td>{+row.elderly_present === 1 ? '✅' : '—'}</td>
                  <td>{+row.children_present === 1 ? '✅' : '—'}</td>
                  <td>{+row.food_shortage === 1 ? '✅' : '—'}</td>
                  <td>{row.hours_waiting}h</td>
                  <td><span className="score-value" style={{ color: getSeverityColor(row.severity_score) }}>{row.severity_score}</span></td>
                  <td><span className={`severity-badge ${label}`}>{label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default DataTable;
