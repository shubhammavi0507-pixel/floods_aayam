import { useState } from 'react';
import Sidebar from './components/Sidebar';
import UploadPage from './pages/UploadPage';
import LiveDashboard from './pages/LiveDashboard';

function App() {
  const [activePage, setActivePage] = useState('upload');
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {activePage === 'upload' ? <UploadPage /> : <LiveDashboard />}
      </main>
    </div>
  );
}
export default App;
