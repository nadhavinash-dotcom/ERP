import React from 'react';

export default function WorkforcePlanning() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Workforce Planning & Capacity</h2>
          <p className="text-sm text-text-secondary">AI-driven labor analytics and department growth forecasting</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span> Export Report
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> Create Requisition
          </button>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Total Headcount</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">+2.1%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">12,450</div>
          <div className="text-xs text-text-secondary mt-1">vs. last quarter (12,190)</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Labor Budget</span>
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">-0.4%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">$142.8M</div>
          <div className="text-xs text-text-secondary mt-1">Budgeted: $143.4M</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Capacity Utilization</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">Optimal</span>
          </div>
          <div className="text-3xl font-black text-text-primary">88.4%</div>
          <div className="text-xs text-text-secondary mt-1">Global aggregate</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Retention Rate</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">+1.2%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">94.5%</div>
          <div className="text-xs text-text-secondary mt-1">Exceeds industry avg (91%)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Headcount Forecasting */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-text-primary">AI Headcount Forecasting</h3>
            <div className="flex items-center gap-4 text-xs text-text-secondary">
              <div className="flex items-center gap-1"><span className="size-3 rounded-full bg-primary"></span> Actual</div>
              <div className="flex items-center gap-1"><span className="size-3 rounded-full bg-primary/30 border border-primary border-dashed"></span> AI Forecast</div>
            </div>
          </div>
          <div className="flex-1 flex items-end gap-2 h-48 mt-auto">
            {/* Mock Chart */}
            {[40, 45, 50, 60, 70, 80].map((h, i) => (
              <div key={`actual-${i}`} className="flex-1 bg-primary/80 rounded-t-md" style={{ height: `${h}%` }}></div>
            ))}
            {[85, 90, 95, 100].map((h, i) => (
              <div key={`forecast-${i}`} className="flex-1 bg-primary/20 border-2 border-primary/50 border-dashed rounded-t-md" style={{ height: `${h}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-text-secondary px-2">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
          </div>
        </div>

        {/* Strategic Hiring Needs */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            <h3 className="font-bold text-text-primary">Strategic Hiring Needs</h3>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border-l-4 border-amber-500 bg-amber-50/50 p-4 rounded-r-lg border-y border-r border-border">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-text-primary text-sm">Product Engineering</h4>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">CRITICAL</span>
              </div>
              <p className="text-xs text-text-secondary mb-2">Growth exceeds capacity by 14%. AI suggests 8 new roles.</p>
              <button className="text-primary text-xs font-bold hover:underline cursor-pointer">Review Recommendations</button>
            </div>
            <div className="border-l-4 border-blue-500 bg-blue-50/50 p-4 rounded-r-lg border-y border-r border-border">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-text-primary text-sm">Customer Success</h4>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">MEDIUM</span>
              </div>
              <p className="text-xs text-text-secondary mb-2">Expanding in EMEA. 4 new Customer Support roles needed by Q3.</p>
              <button className="text-primary text-xs font-bold hover:underline cursor-pointer">Add to Pipeline</button>
            </div>
            <div className="border-l-4 border-slate-400 bg-slate-50/50 p-4 rounded-r-lg border-y border-r border-border">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-text-primary text-sm">Marketing Analytics</h4>
                <span className="bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded">LOW</span>
              </div>
              <p className="text-xs text-text-secondary mb-2">Stable capacity. Backfill recommended for upcoming churn.</p>
              <button className="text-primary text-xs font-bold hover:underline cursor-pointer">View Detail</button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Departmental Capacity Heatmap */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-text-primary mb-1">Departmental Capacity Heatmap</h3>
          <p className="text-xs text-text-secondary mb-6">Resource allocation vs. current project load</p>
          
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-text-primary">Operations</span>
                <span className="font-bold text-red-600">96% - Overloaded</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2.5">
                <div className="bg-red-500 h-2.5 rounded-full" style={{ width: '96%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-text-primary">Engineering</span>
                <span className="font-bold text-amber-500">89% - Near Capacity</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2.5">
                <div className="bg-amber-400 h-2.5 rounded-full" style={{ width: '89%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-text-primary">Sales & Marketing</span>
                <span className="font-bold text-primary">74% - Healthy</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: '74%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-text-primary">Human Resources</span>
                <span className="font-bold text-slate-500">62% - Excess Capacity</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2.5">
                <div className="bg-slate-400 h-2.5 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Labor Budget vs. Actuals */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-text-primary">Labor Budget vs. Actuals</h3>
            <button className="text-primary text-sm font-bold hover:underline cursor-pointer">Details</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-text-secondary uppercase tracking-wider border-b border-border">
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Budget</th>
                <th className="pb-3 font-medium">Actual</th>
                <th className="pb-3 font-medium text-right">Variance</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border/50">
                <td className="py-3 text-text-primary font-medium">Engineering</td>
                <td className="py-3 text-text-secondary">$4.2M</td>
                <td className="py-3 text-text-primary">$4.1M</td>
                <td className="py-3 text-right font-bold text-green-600">-2.4%</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 text-text-primary font-medium">Sales</td>
                <td className="py-3 text-text-secondary">$3.8M</td>
                <td className="py-3 text-text-primary">$3.95M</td>
                <td className="py-3 text-right font-bold text-red-600">+3.9%</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 text-text-primary font-medium">Marketing</td>
                <td className="py-3 text-text-secondary">$2.1M</td>
                <td className="py-3 text-text-primary">$1.9M</td>
                <td className="py-3 text-right font-bold text-green-600">-9.5%</td>
              </tr>
              <tr>
                <td className="py-3 text-text-primary font-medium">Support</td>
                <td className="py-3 text-text-secondary">$1.5M</td>
                <td className="py-3 text-text-primary">$1.55M</td>
                <td className="py-3 text-right font-bold text-red-600">+3.3%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
