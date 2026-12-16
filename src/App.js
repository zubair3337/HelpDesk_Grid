import React, { useState } from 'react';
import './App.css';
import NavBar from './components/NavBar';
import Banner from './components/Banner';
import MetricsRow from './components/MetricsRow';
import ShipmentTable from './components/ShipmentTable';
import CostAnomalyPanel from './components/CostAnomalyPanel';
import ReleaseChecklist from './components/ReleaseChecklist';
import Footer from './components/Footer';

function App() {
  const [selectedEnv, setSelectedEnv] = useState('production-ap-south-1');

  return (
    <div className="app-shell">
      <NavBar selectedEnv={selectedEnv} onEnvChange={setSelectedEnv} />
      <main className="main-content">
        <Banner selectedEnv={selectedEnv} />
        <MetricsRow />
        <div className="section-grid">
          <ShipmentTable />
          <CostAnomalyPanel />
        </div>
        <ReleaseChecklist />
      </main>
      <Footer />
    </div>
  );
}

export default App;
