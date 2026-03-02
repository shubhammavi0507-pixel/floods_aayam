function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🌊</span>
        <h2>Flood Response<br/>Command</h2>
        <p>DISASTER CONTROL ROOM</p>
      </div>
      <nav className="sidebar-nav">
        <button className={`nav-item ${activePage === 'upload' ? 'active' : ''}`} onClick={() => setActivePage('upload')}>
          <span className="nav-icon">📂</span> CSV Upload
        </button>
        <button className={`nav-item ${activePage === 'live' ? 'active' : ''}`} onClick={() => setActivePage('live')}>
          <span className="nav-icon">📡</span> Live Simulation
        </button>
      </nav>
      <div className="sidebar-status">
        <span className="status-dot"></span>
        <span>SYSTEM ONLINE</span>
      </div>
    </aside>
  );
}
export default Sidebar;
