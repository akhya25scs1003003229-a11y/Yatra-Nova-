import React from 'react';
import { SimulationResponse, Train, WhatIfRequest } from '../types';
import { KpiSummary } from '../components/KpiSummary';
import { RailwayNetwork } from '../components/RailwayNetwork';
import { LiveAlertsPanel } from '../components/LiveAlertsPanel';
import { ExplainableRecommendation } from '../components/ExplainableRecommendation';
import { WhatIfSimulator } from '../components/WhatIfSimulator';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';

interface DashboardPageProps {
  state: SimulationResponse;
  onSelectTrain: (train: Train) => void;
  selectedTrainId?: string | null;
  onRunSimulation: (req: WhatIfRequest) => void;
  isLoading: boolean;
  onToggleTrackBlock?: (trackId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  state,
  onSelectTrain,
  selectedTrainId,
  onRunSimulation,
  isLoading,
  onToggleTrackBlock,
}) => {
  return (
    <div className="flex flex-col gap-4 p-4 max-w-[1700px] mx-auto">
      {/* 1. Top KPI Summary */}
      <KpiSummary
        kpis={state.scenario_name === 'Current Baseline Operations' ? state.before_after.before : state.before_after.after}
        beforeAfter={state.scenario_name === 'Current Baseline Operations' ? undefined : state.before_after}
        isSimulated={state.scenario_name !== 'Current Baseline Operations'}
      />

      {/* 2. Main Grid: Center Map & Right Decision Panels */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Left/Center: Interactive SVG OCC Network Map (8 Columns) */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          <RailwayNetwork
            stations={state.network.stations}
            junctions={state.network.junctions}
            tracks={state.network.tracks}
            trains={state.trains}
            conflicts={state.conflicts}
            selectedTrainId={selectedTrainId}
            onSelectTrain={onSelectTrain}
            onToggleTrackBlock={onToggleTrackBlock}
          />

          {/* Quick What-If Simulator Panel right below the map */}
          <WhatIfSimulator
            trains={state.trains}
            tracks={state.network.tracks}
            onRunSimulation={onRunSimulation}
            isLoading={isLoading}
            activeScenario={state.scenario_name}
          />
        </div>

        {/* Right Column: Live Alerts & AI Recommendation (4 Columns) */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          {/* Live Conflict Alerts */}
          <div className="h-[240px]">
            <LiveAlertsPanel
              conflicts={state.conflicts}
              onTriggerScenario={(preset) =>
                onRunSimulation({
                  scenario_preset: preset as any,
                  blocked_track_ids: [],
                  train_delay_adjustments: {},
                  train_priority_adjustments: {},
                  speed_restrictions_kmh: {},
                })
              }
            />
          </div>

          {/* Explainable Recommendation */}
          <ExplainableRecommendation
            bestStrategy={state.best_strategy}
            explanation={state.explanation}
            beforeAfter={state.before_after}
            allStrategies={state.strategies}
          />
        </div>
      </div>

      {/* 3. Before vs After Optimization Comparison Matrix */}
      <div className="mt-1">
        <BeforeAfterComparison
          beforeAfter={state.before_after}
          scenarioName={state.scenario_name}
        />
      </div>
    </div>
  );
};
