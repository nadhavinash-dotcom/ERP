import React from 'react';

export default function Dashboard() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-2">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">System Health Map</h1>
          <p className="text-text-secondary text-base font-normal">Real-time overview of your AI-Powered ERP infrastructure.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Status */}
          <div className="lg:col-span-2 flex flex-col gap-4 bg-surface rounded-xl border border-border p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-text-primary text-xl font-bold">Global Infrastructure</h2>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold border border-emerald-200">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                All Systems Operational
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="flex flex-col gap-1 p-4 bg-background rounded-lg border border-border">
                <span className="text-text-secondary text-xs font-bold uppercase">CPU Usage</span>
                <span className="text-text-primary text-2xl font-bold">34%</span>
                <div className="w-full bg-black/5 h-1.5 rounded-full mt-2">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: '34%' }}></div>
                </div>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-background rounded-lg border border-border">
                <span className="text-text-secondary text-xs font-bold uppercase">Memory</span>
                <span className="text-text-primary text-2xl font-bold">62%</span>
                <div className="w-full bg-black/5 h-1.5 rounded-full mt-2">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '62%' }}></div>
                </div>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-background rounded-lg border border-border">
                <span className="text-text-secondary text-xs font-bold uppercase">Active Agents</span>
                <span className="text-text-primary text-2xl font-bold">1,204</span>
                <span className="text-emerald-600 text-xs font-bold mt-1">+12 this hour</span>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-background rounded-lg border border-border">
                <span className="text-text-secondary text-xs font-bold uppercase">API Latency</span>
                <span className="text-text-primary text-2xl font-bold">42ms</span>
                <span className="text-emerald-600 text-xs font-bold mt-1">-5ms avg</span>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="flex flex-col gap-4 bg-surface rounded-xl border border-border p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-purple-600">auto_awesome</span>
              <h2 className="text-text-primary text-xl font-bold">AI Insights</h2>
            </div>
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <span className="material-symbols-outlined text-purple-600 shrink-0">trending_up</span>
                <div>
                  <p className="text-purple-900 text-sm font-bold">Sales Velocity Increased</p>
                  <p className="text-purple-800 text-xs mt-1">AI SDRs have booked 15% more meetings this week compared to last.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <span className="material-symbols-outlined text-amber-600 shrink-0">inventory_2</span>
                <div>
                  <p className="text-amber-900 text-sm font-bold">Low Stock Warning</p>
                  <p className="text-amber-800 text-xs mt-1">Predictive model suggests running out of SKU-A92 in 4 days.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="material-symbols-outlined text-blue-600 shrink-0">group_add</span>
                <div>
                  <p className="text-blue-900 text-sm font-bold">New Candidates Found</p>
                  <p className="text-blue-800 text-xs mt-1">TalentAI sourced 5 new matches for the Senior Dev role.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Module Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
          {['CRM Pipeline', 'HR & Sourcing', 'Finance', 'Inventory'].map((module, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-background border border-border flex items-center justify-center text-text-secondary">
                  <span className="material-symbols-outlined">
                    {i === 0 ? 'view_kanban' : i === 1 ? 'group' : i === 2 ? 'payments' : 'inventory_2'}
                  </span>
                </div>
                <div>
                  <p className="text-text-primary font-bold">{module}</p>
                  <p className="text-emerald-600 text-xs font-medium">Online</p>
                </div>
              </div>
              <button className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
