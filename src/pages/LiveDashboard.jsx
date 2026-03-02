import { useState, useEffect, useRef, useCallback } from 'react';
import MetricCard from '../components/MetricCard';
import TopPriorityCards from '../components/TopPriorityCards';
import DataTable from '../components/DataTable';
import SeverityChart from '../components/SeverityChart';
import { generateSimulatedCall } from '../utils/scoring';

const MAX_CALLS = 30;

function LiveDashboard() {
  const [calls, setCalls] = useState([]);
  const [running, setRunning] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const timerRef = useRef(null);

  // Add one simulated call to state — pure JS, no API needed
  const addCall = useCallback(() => {
    const newCall = generateSimulatedCall();
    setCalls(prev =>
      [newCall, ...prev]
        .slice(0, MAX_CALLS)
        .sort((a, b) => b.severity_score - a.severity_score)
    );
    setLastUpdate(new Date().toLocaleTimeString());
  }, []);

  const startSimulation = useCallback(() => {
    setRunning(true);
    addCall(); // immediate first call
    const schedule = () => {
      const delay = 3000 + Math.random() * 2000;
      timerRef.current = setTimeout(() => {
        addCall();
        if (timerRef.current !== null) schedule();
      }, delay);
    };
    schedule();
  }, [addCall]);

  const stopSimulation = () => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    setRunning(false);
  };

  const clearAll = () => {
    stopSimulation();
    setCalls([]);
    setLastUpdate(null);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const totalCalls = calls.length;
  const maxScore   = calls.length > 0 ? Math.max(...calls.map(d => d.severity_score)) : 0;
  const avgScore   = calls.length > 0 ? (calls.reduce((s, d) => s + d.severity_score, 0) / calls.length).toFixed(1) : 0;

  return (
    <div>
      <div className="page-header">
        <h1>
          📡 Live Distress Simulation
          {running && <span className="live-indicator"><span className="live-dot"></span>LIVE</span>}
        </h1>
        <p>Simulates incoming flood distress calls every 3–5 seconds. Runs entirely in your browser.</p>
        {lastUpdate && <div className="timestamp">Last update: {lastUpdate}</div>}
      </div>

      <div className="sim-controls">
        {!running
          ? <button className="btn btn-primary" onClick={startSimulation}>▶ Start Simulation</button>
          : <button className="btn btn-danger" onClick={stopSimulation}>⏹ Stop Simulation</button>
        }
        <button className="btn btn-secondary" onClick={clearAll}>🗑 Clear All</button>
      </div>

      <div className="metrics-row">
        <MetricCard label="Active Calls" value={totalCalls} colorClass="blue" icon="📡" sub={`Max ${MAX_CALLS} shown`} />
        <MetricCard label="Highest Severity" value={maxScore} colorClass="red" icon="🚨" sub="Most critical score" />
        <MetricCard label="Avg Severity" value={avgScore} colorClass="orange" icon="📊" sub="Rolling average" />
      </div>

      {calls.length > 0 ? (
        <>
          <TopPriorityCards data={calls} />
          <SeverityChart data={calls} />
          <DataTable data={calls} />
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 40px', color: '#4a5568', border: '1px dashed #1e2d45', borderRadius: 12 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📡</div>
          <p style={{ fontSize: 16 }}>Press <strong>Start Simulation</strong> to begin receiving distress calls.</p>
        </div>
      )}
    </div>
  );
}
export default LiveDashboard;
