import React from 'react';

export default function ExitManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Exit Management</h2>
          <p className="text-sm text-text-secondary mt-1">AI-driven offboarding, predictive attrition, and knowledge transfer.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-bold hover:bg-red-700 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">logout</span> Initiate Offboarding
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Predictive Attrition */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500">warning</span>
                <h3 className="font-bold text-text-primary text-lg">Predictive Attrition Risk</h3>
              </div>
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded border border-amber-200">High Alert</span>
            </div>

            <p className="text-sm text-text-secondary mb-6">
              AI models indicate a <span className="font-bold text-amber-600">15% increase</span> in flight risk within the Engineering department over the next 90 days, correlated with recent leadership changes and compensation stagnation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* High Risk Individual */}
              <div className="border border-border rounded-xl p-4 bg-red-50/50 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-black/10 overflow-hidden">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcIgDOVXYgXt6lkb_9371WcBhTpulyfJZBSnzeI70kvhYgXztj-S7ljYOauCYX_vG3FKyAo_IMTnYfSJbl20ukxgIRyF83HeDh1zj-vww8pPhGTLR6J-a-NO7qlNpTHG0eUJ7LmF3VeEWceu-Og-QhYdJpwml8f-V-O7KqBsSvjFWpWimPLGf2SpEKf-u8qmYt8iJNvvn4vcO8G384ABBBxIeumhlzXmK2DQZ7zWDf0oZ2ClFTGntgCdp263atBe5G_LcOQnYnUw" alt="Sam Chen" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-sm">Sam Chen</h4>
                      <p className="text-xs text-text-secondary">Senior Architect</p>
                    </div>
                  </div>
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded">82% Risk</span>
                </div>
                <div className="text-xs text-text-secondary mb-3">
                  <p><span className="font-bold">Key Drivers:</span> Below market comp (-12%), low recent engagement in Slack.</p>
                </div>
                <button className="w-full py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                  Schedule Check-in
                </button>
              </div>

              {/* High Risk Individual */}
              <div className="border border-border rounded-xl p-4 bg-amber-50/50 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-black/10 overflow-hidden">
                      <div className="w-full h-full bg-slate-300"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-sm">Jordan Taylor</h4>
                      <p className="text-xs text-text-secondary">ML Engineer</p>
                    </div>
                  </div>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">65% Risk</span>
                </div>
                <div className="text-xs text-text-secondary mb-3">
                  <p><span className="font-bold">Key Drivers:</span> Manager transition, project cancellation.</p>
                </div>
                <button className="w-full py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                  Review Career Path
                </button>
              </div>
            </div>
          </div>

          {/* Active Offboarding Workflows */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-6">Active Offboarding Workflows</h3>
            
            <div className="flex flex-col gap-4">
              {/* Offboarding 1 */}
              <div className="border border-border rounded-xl p-4 flex flex-col gap-4 bg-surface shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-black/10 overflow-hidden">
                      <div className="w-full h-full bg-slate-300"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-sm">Michael Chang</h4>
                      <p className="text-xs text-text-secondary">Product Manager • Last Day: Nov 15</p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded border border-blue-200">In Progress (45%)</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="flex items-center gap-2 p-2 border border-border rounded bg-black/5">
                    <span className="material-symbols-outlined text-green-500 text-[16px]">check_circle</span>
                    <span className="text-xs font-medium text-text-primary">Exit Interview</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 border border-border rounded bg-black/5">
                    <span className="material-symbols-outlined text-amber-500 text-[16px]">pending</span>
                    <span className="text-xs font-medium text-text-primary">Knowledge Transfer</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 border border-border rounded bg-black/5">
                    <span className="material-symbols-outlined text-text-secondary text-[16px]">radio_button_unchecked</span>
                    <span className="text-xs font-medium text-text-primary">IT Revocation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Exit Insights */}
        <div className="flex flex-col gap-6">
          {/* Exit Interview Insights */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">psychology</span>
              <h3 className="font-bold text-text-primary">AI Exit Insights</h3>
            </div>
            
            <p className="text-xs text-text-secondary mb-4">Synthesized from 12 exit interviews in Q3.</p>
            
            <div className="flex flex-col gap-4">
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Top Reasons for Leaving</h4>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-text-primary">Compensation</span>
                    <span className="font-bold text-red-500">42%</span>
                  </div>
                  <div className="w-full bg-black/5 rounded-full h-1.5">
                    <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm mt-2">
                    <span className="text-text-primary">Career Growth</span>
                    <span className="font-bold text-amber-500">35%</span>
                  </div>
                  <div className="w-full bg-black/5 rounded-full h-1.5">
                    <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm mt-2">
                    <span className="text-text-primary">Management</span>
                    <span className="font-bold text-blue-500">15%</span>
                  </div>
                  <div className="w-full bg-black/5 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-black/5 rounded-xl p-4 border border-border italic text-sm text-text-secondary leading-relaxed mt-2">
                "AI Sentiment Analysis indicates a growing frustration with the lack of clear progression paths for mid-level engineers. Recommend implementing structured mentorship programs."
              </div>
            </div>
          </div>

          {/* Knowledge Transfer Status */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4">Knowledge Transfer Risk</h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center p-3 border border-border rounded-lg bg-red-50/50">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Core API Documentation</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Owner: Michael Chang</p>
                </div>
                <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded">At Risk</span>
              </div>
              <div className="flex justify-between items-center p-3 border border-border rounded-lg bg-green-50/50">
                <div>
                  <h4 className="font-bold text-text-primary text-sm">Q4 Roadmap</h4>
                  <p className="text-xs text-text-secondary mt-0.5">Owner: Michael Chang</p>
                </div>
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded">Transferred</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
