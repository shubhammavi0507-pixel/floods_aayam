import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getSeverityColor } from '../utils/scoring';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div style={{ background: '#1a2235', border: '1px solid #1e2d45', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
        <p style={{ color: '#e8eaf0', fontWeight: 700 }}>{d.full_location}</p>
        <p style={{ color: getSeverityColor(d.severity_score), fontFamily: 'monospace' }}>Score: {d.severity_score}</p>
      </div>
    );
  }
  return null;
};

function SeverityChart({ data }) {
  if (!data || data.length === 0) return null;
  const chartData = data.slice(0, 10).map(d => ({
    location: d.location.length > 12 ? d.location.slice(0, 12) + '…' : d.location,
    severity_score: d.severity_score,
    full_location: d.location
  }));
  return (
    <div className="chart-section">
      <h3>📊 Severity Score Comparison (Top 10)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 4, right: 20, left: 0, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
          <XAxis dataKey="location" tick={{ fill: '#8892a4', fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
          <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="severity_score" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, i) => <Cell key={i} fill={getSeverityColor(entry.severity_score)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default SeverityChart;
