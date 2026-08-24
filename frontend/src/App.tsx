import React, { useState, useEffect } from 'react';
import { SimulationResponse, Train, WhatIfRequest } from './types';
import { RailwayApiService } from './services/api';
import { INITIAL_MOCK_STATE } from './services/mockFallback';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { TrainDetailModal } from './components/TrainDetailModal';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { LiveNetworkPage } from './pages/LiveNetworkPage';
import { WhatIfPage } from './pages/WhatIfPage';
import { TrainFleetPage } from './pages/TrainFleetPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [simState, setSimState] = useState<SimulationResponse>(INITIAL_MOCK_STATE);
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Initial load
  useEffect(() => {
    loadInitialState();
  }, []);

  const loadInitialState = async () => {
    setIsLoading(true);
    const connected = await RailwayApiService.checkBackendHealth();
    setIsBackendConnected(connected);
    const data = await RailwayApiService.getCurrentState();
    setSimState(data);
    setIsLoading(false);
    showNotification('Baseline timetable loaded. 1 active conflict detected at Junction J1.');
  };

  const handleRunSimulation = async (request: WhatIfRequest) => {
    setIsLoading(true);
    showNotification('Executing discrete simulation & Pareto multi-objective optimization...');
    const result = await RailwayApiService.runSimulation(request);
    setSimState(result);
    setIsLoading(false);
    showNotification(`Simulation complete: ${result.best_strategy.name} selected.`);
  };

  const handleToggleTrackBlock = (trackId: string) => {
    const isCurrentlyBlocked = simState.network.tracks[trackId]?.is_blocked || false;
    const currentBlocked = Object.values(simState.network.tracks)
      .filter((t) => t.is_blocked)
      .map((t) => t.id);

    const newBlocked = isCurrentlyBlocked
      ? currentBlocked.filter((id) => id !== trackId)
      : [...currentBlocked, trackId];

    handleRunSimulation({
      scenario_preset: newBlocked.includes('TRK_2') ? 'BLOCK_TRACK_2' : 'CUSTOM',
      blocked_track_ids: newBlocked,
      train_delay_adjustments: {},
      train_priority_adjustments: {},
      speed_restrictions_kmh: {},
    });
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white">
      {/* Header Bar */}
      <Header
        isBackendConnected={isBackendConnected}
        totalConflicts={simState.conflicts.length}
        onQuickReset={loadInitialState}
        isSimulated={simState.scenario_name !== 'Current Baseline Operations'}
      />

      {/* Navigation Tabs */}
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        conflictCount={simState.conflicts.length}
        trainCount={simState.trains.length}
      />

      {/* Active Toast Notification */}
      {notification && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#0d1e38] border border-cyan-500/50 text-cyan-200 text-xs px-4 py-2.5 rounded-lg shadow-2xl flex items-center gap-2 font-mono animate-bounce">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span>{notification}</span>
        </div>
      )}

      {/* Main View Container */}
      <main className="flex-1 pb-10">
        {activeTab === 'dashboard' && (
          <DashboardPage
            state={simState}
            onSelectTrain={setSelectedTrain}
            selectedTrainId={selectedTrain?.id}
            onRunSimulation={handleRunSimulation}
            isLoading={isLoading}
            onToggleTrackBlock={handleToggleTrackBlock}
          />
        )}

        {activeTab === 'network' && (
          <LiveNetworkPage
            state={simState}
            onSelectTrain={setSelectedTrain}
            selectedTrainId={selectedTrain?.id}
            onToggleTrackBlock={handleToggleTrackBlock}
          />
        )}

        {activeTab === 'whatif' && (
          <WhatIfPage
            state={simState}
            onRunSimulation={handleRunSimulation}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'fleet' && (
          <TrainFleetPage
            trains={simState.trains}
            onSelectTrain={setSelectedTrain}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsPage />}

        {activeTab === 'about' && <AboutPage />}
      </main>

      {/* Train Telemetry Inspection Modal */}
      <TrainDetailModal
        train={selectedTrain}
        onClose={() => setSelectedTrain(null)}
      />
    </div>
  );
}

export default App;
