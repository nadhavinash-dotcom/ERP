import React from 'react';

export default function CustomerService() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Customer Service & Support</h2>
          <p className="text-sm text-text-secondary mt-1">Smart case routing, SLA protection, and real-time CSAT/NPS analysis.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Ticket
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Smart Ticket Routing */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">support_agent</span>
                <h3 className="font-bold text-text-primary">Smart Ticket Routing</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Triage Active
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI reads context, generates Ticket ID, assigns Priority (P1-P4), and routes to the best agent to protect SLAs.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* Ticket 1 */}
              <div className="border border-border rounded-lg p-4 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#TKT-8492</span>
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">P1 - Critical</span>
                  </div>
                  <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">timer</span> SLA: 1h 45m
                  </span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">Production Database Down</h4>
                <p className="text-xs text-text-secondary italic mb-3">"Our main application is returning 500 errors. We need immediate assistance."</p>
                
                <div className="bg-white border border-red-200 rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">auto_awesome</span>
                    Routed to: <span className="font-bold text-text-primary">Sarah Jenkins (DBA Expert)</span>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">View Case</button>
                </div>
              </div>

              {/* Ticket 2 */}
              <div className="border border-border rounded-lg p-4 bg-surface hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#TKT-8495</span>
                    <span className="bg-amber-100 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded">P3 - Normal</span>
                  </div>
                  <span className="text-xs font-bold text-text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">timer</span> SLA: 23h 10m
                  </span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">Billing Question</h4>
                <p className="text-xs text-text-secondary italic mb-3">"Can you explain the prorated charge on my last invoice?"</p>
                
                <div className="bg-black/5 border border-border rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">auto_awesome</span>
                    Routed to: <span className="font-bold text-text-primary">Finance Support Queue</span>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">View Case</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Post-Resolution Analytics */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">analytics</span>
              <h3 className="font-bold text-text-primary">Post-Resolution Analytics</h3>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI triggers surveys upon resolution and parses review text to calculate real-time CSAT and NPS.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="border border-border rounded-lg p-4 text-center bg-green-50">
                <span className="text-xs text-green-800 uppercase font-bold block mb-1">CSAT Score</span>
                <span className="text-3xl font-black text-green-700">4.8<span className="text-lg text-green-600/70">/5</span></span>
              </div>
              <div className="border border-border rounded-lg p-4 text-center bg-blue-50">
                <span className="text-xs text-blue-800 uppercase font-bold block mb-1">NPS</span>
                <span className="text-3xl font-black text-blue-700">+64</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-text-primary text-sm border-b border-border pb-2">Recent AI Sentiment Analysis</h4>
              
              <div className="border border-border rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-text-primary">#TKT-8450 (Resolved)</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded border border-green-200">Positive</span>
                </div>
                <p className="text-xs text-text-secondary italic mb-2">"Sarah was amazing! Fixed the database issue in 10 minutes. Lifesaver!"</p>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-black/5 px-2 py-0.5 rounded text-text-secondary">Speed</span>
                  <span className="text-[10px] bg-black/5 px-2 py-0.5 rounded text-text-secondary">Expertise</span>
                </div>
              </div>

              <div className="border border-border rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-text-primary">#TKT-8422 (Resolved)</span>
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded border border-amber-200">Neutral</span>
                </div>
                <p className="text-xs text-text-secondary italic mb-2">"Issue is fixed, but it took 3 days to get a response initially."</p>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded border border-red-200">SLA Miss</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
