import React, { useState } from 'react';

export default function LeadOpportunityManagement() {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* AI SDR Stats Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-border bg-surface shrink-0">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-text-secondary text-xs font-medium uppercase">AI Engagement Score Avg</span>
            <span className="material-symbols-outlined text-[16px] text-primary">auto_awesome</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-text-primary text-2xl font-bold">78/100</p>
            <p className="text-emerald-500 text-sm font-bold">+5 pts</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-text-secondary text-xs font-medium uppercase">Predicted Pipeline Value</p>
          <div className="flex items-baseline gap-2">
            <p className="text-text-primary text-2xl font-bold">$1.8M</p>
            <p className="text-emerald-500 text-sm font-bold">+12%</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-text-secondary text-xs font-medium uppercase">Win Probability Avg</p>
          <div className="flex items-baseline gap-2">
            <p className="text-text-primary text-2xl font-bold">64%</p>
            <p className="text-emerald-500 text-sm font-bold">+4%</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-text-secondary text-xs font-medium uppercase">Leads Auto-Qualified</span>
            <span className="material-symbols-outlined text-[16px] text-purple-500">bolt</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-text-primary text-2xl font-bold">142</p>
          </div>
        </div>
      </div>

      {/* Pipeline Controls */}
      <div className="flex items-center justify-between px-6 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="text-text-primary text-xl font-bold">The Pipeline Predictor</h2>
          <span className="bg-black/5 text-text-secondary text-xs px-2 py-0.5 rounded-full font-medium">Q3 2024</span>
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

      {/* Content Area */}
      {viewMode === 'kanban' ? (
        <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar px-6 pb-6">
          <div className="flex h-full gap-6 min-w-max">
            {/* Column 1: New Leads (Auto-Scored) */}
            <div className="flex w-96 flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-border">
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">New Leads <span className="ml-2 text-text-secondary">2</span></h3>
                <span className="text-xs font-medium text-text-secondary">AI Scoring</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                {/* Card 1 */}
                <div className="group flex flex-col gap-3 rounded-xl bg-surface p-4 shadow-sm border border-border hover:border-primary/50 transition-all cursor-pointer">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-text-secondary">#LEAD-102</span>
                    <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold border border-green-200">
                      <span className="material-symbols-outlined text-[12px]">auto_awesome</span> Score: 85
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-base">Acme Corp Expansion</h4>
                    <p className="text-sm text-text-secondary">Source: LinkedIn Ad (UTM: campaign_q3)</p>
                  </div>
                  
                  {/* Recorded Response & AI Suggestion */}
                  <div className="flex flex-col gap-2 mt-1">
                    <div className="bg-blue-50 border border-blue-100 p-2 rounded text-xs text-blue-900">
                      <span className="font-bold block mb-1 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">forum</span> Latest Response:</span>
                      "We are looking to scale our operations next quarter and need a robust solution."
                    </div>
                    <div className="bg-indigo-50 border border-indigo-200 p-2 rounded text-xs text-indigo-900">
                      <span className="font-bold block mb-1 flex items-center gap-1 text-indigo-700"><span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Suggested Action:</span>
                      Send "Enterprise Scalability" case study and request a 15-min discovery call.
                      <button className="mt-2 w-full py-1.5 bg-indigo-600 text-white rounded font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">send</span> Send Email Now
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-1 pt-3 border-t border-border">
                    <button className="text-xs font-bold text-primary hover:underline">Auto-Qualify</button>
                    <span className="text-xs text-text-secondary">2m ago</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Qualified / Discovery */}
            <div className="flex w-96 flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-primary">
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">Qualified <span className="ml-2 text-text-secondary">1</span></h3>
                <span className="text-xs font-medium text-text-secondary">Predicting Value</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                {/* Card 3 */}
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
                  <div className="flex gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-600 border border-orange-200">
                      <span className="material-symbols-outlined text-[12px]">warning</span> Comp: Salesforce
                    </span>
                  </div>
                  
                  {/* Recorded Response & AI Suggestion */}
                  <div className="flex flex-col gap-2 mt-1">
                    <div className="bg-blue-50 border border-blue-100 p-2 rounded text-xs text-blue-900">
                      <span className="font-bold block mb-1 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">call</span> Call Transcript Snippet:</span>
                      "Pricing is a bit of a concern compared to Salesforce's current offer."
                    </div>
                    <div className="bg-indigo-50 border border-indigo-200 p-2 rounded text-xs text-indigo-900">
                      <span className="font-bold block mb-1 flex items-center gap-1 text-indigo-700"><span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Deal Strategy:</span>
                      Recommend SKU: Enterprise Plus. Allowed Discount Margin: 15% to beat competitor pricing.
                      <button className="mt-2 w-full py-1.5 bg-indigo-600 text-white rounded font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">request_quote</span> Generate Quote
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-1 pt-3 border-t border-border">
                    <span className="text-sm font-semibold text-text-primary">Pred: $85,000</span>
                    <span className="text-xs text-primary font-bold">Close: Oct 15</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Closed Lost (Analysis) */}
            <div className="flex w-96 flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-red-500">
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide">Closed Lost <span className="ml-2 text-text-secondary">1</span></h3>
                <span className="text-xs font-medium text-text-secondary">AI Categorized</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                {/* Card 5 */}
                <div className="group flex flex-col gap-3 rounded-xl bg-surface p-4 shadow-sm border border-border hover:border-red-500/50 transition-all cursor-pointer relative overflow-hidden opacity-75">
                  <div className="flex justify-between items-start relative z-10">
                    <span className="text-xs font-bold text-text-secondary">#DEAL-045</span>
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Lost</span>
                  </div>
                  <div className="relative z-10">
                    <h4 className="font-bold text-text-primary text-base line-through text-text-secondary">Global Implementation</h4>
                    <p className="text-sm text-text-secondary">Apex Industries</p>
                  </div>
                  <div className="bg-red-50 p-2 rounded text-[11px] text-red-800 border border-red-200">
                    <span className="font-bold block mb-1">AI Loss Reason:</span>
                    Pricing too high compared to competitor (HubSpot). Missing key integration feature (Jira).
                  </div>
                  <div className="flex items-center justify-between mt-1 pt-3 border-t border-border relative z-10">
                    <span className="text-sm font-semibold text-text-secondary">$200,000</span>
                    <span className="text-xs text-text-secondary">Lost 2d ago</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Column Button */}
            <div className="flex w-12 flex-col pt-10">
              <button className="flex items-center justify-center size-10 rounded-full bg-black/5 text-text-secondary hover:bg-black/10 hover:text-text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto px-6 pb-6">
          <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/5 border-b border-border">
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Deal Name</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Stage</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">AI Score / Prob</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Latest Response</th>
                  <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">AI Suggested Action</th>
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
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-green-700 text-xs font-bold">
                      <span className="material-symbols-outlined text-[14px]">auto_awesome</span> 85
                    </div>
                  </td>
                  <td className="p-4 text-xs text-text-secondary max-w-[200px] truncate">
                    "We are looking to scale our operations..."
                  </td>
                  <td className="p-4 text-xs text-indigo-700 font-medium max-w-[250px] truncate">
                    Send "Enterprise Scalability" case study
                  </td>
                  <td className="p-4 text-right">
                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer">
                      Send Email
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-black/5 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-text-primary text-sm">Enterprise License</div>
                    <div className="text-xs text-text-secondary">#DEAL-089</div>
                  </td>
                  <td className="p-4">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-200">Qualified</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-blue-700 text-xs font-bold">
                      <span className="material-symbols-outlined text-[14px]">analytics</span> 72%
                    </div>
                  </td>
                  <td className="p-4 text-xs text-text-secondary max-w-[200px] truncate">
                    "Pricing is a bit of a concern compared to..."
                  </td>
                  <td className="p-4 text-xs text-indigo-700 font-medium max-w-[250px] truncate">
                    Recommend SKU: Enterprise Plus with 15% discount
                  </td>
                  <td className="p-4 text-right">
                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer">
                      Generate Quote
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
