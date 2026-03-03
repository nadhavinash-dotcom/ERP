import React, { useState } from 'react';

export default function SalesExecution() {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      <div className="flex items-center justify-between pb-4 shrink-0">
        <div className="flex flex-col gap-1">
          <h2 className="text-text-primary text-2xl md:text-3xl font-black">Sales Execution</h2>
          <p className="text-sm text-text-secondary">High-velocity pipeline, daily tasks, and alerts.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-black/5 rounded-lg p-1 border border-border">
            <button 
              onClick={() => setViewMode('kanban')}
              className={`flex items-center justify-center px-3 py-1 rounded-md text-sm font-medium transition-colors cursor-pointer ${viewMode === 'kanban' ? 'bg-white shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              <span className="material-symbols-outlined text-[18px] mr-1">view_kanban</span>
              Kanban
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`flex items-center justify-center px-3 py-1 rounded-md text-sm font-medium transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-white shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              <span className="material-symbols-outlined text-[18px] mr-1">list</span>
              List
            </button>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-text-secondary hover:bg-black/5 text-sm font-medium transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            <span>Filter</span>
          </button>
        </div>
      </div>

      {viewMode === 'kanban' ? (
        <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar pb-6">
          <div className="flex h-full gap-6 min-w-max">
            {/* Column 1: New Leads */}
            <div className="flex w-96 flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-border">
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">New <span className="ml-2 text-text-secondary">2</span></h3>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                <div className="group flex flex-col gap-3 rounded-xl bg-surface p-4 shadow-sm border border-border hover:border-primary/50 transition-all cursor-pointer">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-text-secondary">#LEAD-102</span>
                    <div className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-0.5 rounded text-[10px] font-bold border border-red-200">
                      <span className="material-symbols-outlined text-[12px]">warning</span> Action Required
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-base">Acme Corp Expansion</h4>
                    <p className="text-sm text-text-secondary">Follow up on pricing request</p>
                  </div>
                  <div className="flex items-center justify-between mt-1 pt-3 border-t border-border">
                    <button className="text-xs font-bold text-primary hover:underline">Mark Done</button>
                    <span className="text-xs text-text-secondary">Due Today</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Qualified / Discovery */}
            <div className="flex w-96 flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-primary">
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">Qualified <span className="ml-2 text-text-secondary">1</span></h3>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                <div className="group flex flex-col gap-3 rounded-xl bg-surface p-4 shadow-sm border border-border hover:border-primary/50 transition-all cursor-pointer ring-1 ring-primary/30">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-text-secondary">#DEAL-089</span>
                    <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] font-bold border border-blue-200">
                      <span className="material-symbols-outlined text-[12px]">analytics</span> Win Prob: 72%
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-base">Enterprise License</h4>
                    <p className="text-sm text-text-secondary">TechFlow Systems</p>
                  </div>
                  <div className="flex items-center justify-between mt-1 pt-3 border-t border-border">
                    <span className="text-sm font-semibold text-text-primary">Pred: $85,000</span>
                    <span className="text-xs text-primary font-bold">Close: Oct 15</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto pb-6">
          <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/5 border-b border-border">
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Deal Name</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Stage</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Value</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Task</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-black/5 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-text-primary text-sm">Acme Corp Expansion</div>
                    <div className="text-xs text-text-secondary">#LEAD-102</div>
                  </td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold border border-gray-200">New Lead</span>
                  </td>
                  <td className="p-4 text-sm font-bold text-text-primary">
                    $45,000
                  </td>
                  <td className="p-4 text-xs text-red-600 font-bold">
                    Follow up on pricing request (Due Today)
                  </td>
                  <td className="p-4 text-right">
                    <button className="px-3 py-1.5 bg-primary text-white rounded text-xs font-bold hover:bg-primary-hover transition-colors cursor-pointer">
                      Mark Done
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
