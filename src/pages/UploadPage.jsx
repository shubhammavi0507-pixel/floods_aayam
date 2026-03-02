import { useState, useRef } from 'react';
import Papa from 'papaparse';
import MetricCard from '../components/MetricCard';
import TopPriorityCards from '../components/TopPriorityCards';
import DataTable from '../components/DataTable';
import SeverityChart from '../components/SeverityChart';
import { calculateSeverity, REQUIRED_COLUMNS } from '../utils/scoring';

function UploadPage() {
  const [data, setData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef();

  const processFile = (file) => {
    if (!file) return;
    setError(''); setSuccess('');

    if (!file.name.endsWith('.csv')) {
      setError('Please upload a .csv file only.'); return;
    }

    // Use PapaParse to read CSV entirely in the browser — no backend needed
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;
        if (rows.length === 0) { setError('CSV file is empty.'); return; }

        // Validate required columns exist
        const cols = Object.keys(rows[0]);
        const missing = REQUIRED_COLUMNS.filter(c => !cols.includes(c));
        if (missing.length > 0) {
          setError(`Missing columns: ${missing.join(', ')}`); return;
        }

        // Score each row and sort highest first
        const scored = rows
          .map(row => ({ ...row, severity_score: calculateSeverity(row) }))
          .sort((a, b) => b.severity_score - a.severity_score);

        setData(scored);
        setSuccess(`✅ Successfully loaded ${scored.length} distress reports.`);
      },
      error: () => setError('Could not read the CSV file. Please check the format.')
    });
  };

  const totalCalls = data.length;
  const maxScore   = data.length > 0 ? Math.max(...data.map(d => d.severity_score)) : 0;
  const avgScore   = data.length > 0 ? (data.reduce((s, d) => s + d.severity_score, 0) / data.length).toFixed(1) : 0;

  return (
    <div>
      <div className="page-header">
        <h1>📂 CSV Upload & Analysis</h1>
        <p>Upload a flood distress CSV file. Scoring and ranking happens instantly in your browser.</p>
      </div>

      <div
        className={`upload-zone ${dragging ? 'dragging' : ''}`}
        onClick={() => fileInputRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); processFile(e.dataTransfer.files[0]); }}
      >
        <div className="upload-icon">📄</div>
        <h3>Drop your CSV file here</h3>
        <p>or click to browse</p>
        <input type="file" accept=".csv" ref={fileInputRef} style={{ display: 'none' }}
          onChange={e => processFile(e.target.files[0])} />
        <button className="upload-btn" onClick={e => e.stopPropagation()}>Select CSV File</button>
      </div>

      {error   && <div className="error-msg">❌ {error}</div>}
      {success && <div className="success-msg">{success}</div>}

      {data.length > 0 && (
        <>
          <div className="metrics-row">
            <MetricCard label="Total Calls" value={totalCalls} colorClass="blue" icon="📡" sub="Active distress reports" />
            <MetricCard label="Highest Severity" value={maxScore} colorClass="red" icon="🚨" sub="Top severity score" />
            <MetricCard label="Avg Severity" value={avgScore} colorClass="orange" icon="📊" sub="Average across all calls" />
          </div>
          <TopPriorityCards data={data} />
          <SeverityChart data={data} />
          <DataTable data={data} />
        </>
      )}
    </div>
  );
}
export default UploadPage;
