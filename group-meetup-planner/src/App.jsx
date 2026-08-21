import { useState } from 'react';
import MrtGatheringCoordinator from './features/MrtGatheringCoordinator';
import CarparkFinder from './features/CarparkFinder';
import { USE_MOCK } from './config';
import './App.css';

const TABS = [
  { id: 'mrt', label: 'MRT Gathering Coordinator' },
  { id: 'carpark', label: 'Nearest Carpark Finder' },
];

function App() {
  const [activeTab, setActiveTab] = useState('mrt');

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Group Meetup Planner</h1>
        {USE_MOCK && <span className="mock-badge">Mock data — set VITE_USE_MOCK=false to use live LTA data</span>}
      </header>

      <nav className="tab-bar">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? 'active' : ''}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === 'mrt' && <MrtGatheringCoordinator />}
        {activeTab === 'carpark' && <CarparkFinder />}
      </main>
    </div>
  );
}

export default App;
