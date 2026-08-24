import React from 'react';
import {
  LayoutDashboard,
  Network,
  FlaskConical,
  TrainFront,
  BarChart3,
  Info,
  ShieldAlert,
} from 'lucide-react';

export type TabType = 'dashboard' | 'network' | 'whatif' | 'fleet' | 'analytics' | 'about';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  conflictCount: number;
  trainCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  conflictCount,
  trainCount,
}) => {
  const tabs = [
    {
      id: 'dashboard' as TabType,
      label: 'Operations Dashboard',
      icon: LayoutDashboard,
      badge: conflictCount > 0 ? `${conflictCount} Alert` : undefined,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    },
    {
      id: 'network' as TabType,
      label: 'Live Network OCC',
      icon: Network,
      badge: 'Interactive',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    },
    {
      id: 'whatif' as TabType,
      label: 'What-If Decision Simulator',
      icon: FlaskConical,
      badge: 'CORE USP',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold',
    },
    {
      id: 'fleet' as TabType,
      label: 'Train Fleet',
      icon: TrainFront,
      badge: `${trainCount}`,
      badgeColor: 'bg-slate-700/60 text-slate-300 border-slate-600',
    },
    {
      id: 'analytics' as TabType,
      label: 'Analytics & KPIs',
      icon: BarChart3,
    },
    {
      id: 'about' as TabType,
      label: 'SIH & Architecture',
      icon: Info,
    },
  ];

  return (
    <nav className="bg-[#090f1f] border-b border-rail-border px-4 flex items-center justify-between overflow-x-auto select-none">
      <div className="flex items-center gap-1.5 py-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#132347] text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#0e172e] border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded border font-mono ${
                    tab.badgeColor || 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400 font-mono pr-2">
        <span className="text-slate-600">|</span>
        <span>Decision Support Mode</span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          EXPLAINABLE AI ACTIVE
        </span>
      </div>
    </nav>
  );
};
