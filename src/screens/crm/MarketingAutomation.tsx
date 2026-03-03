import React from 'react';

export default function MarketingAutomation() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Marketing Automation</h2>
          <p className="text-sm text-text-secondary mt-1">Drag-and-drop landing pages, drip sequences, and omnichannel journeys.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">web</span> Landing Pages
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Active Campaigns & Sequences */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">account_tree</span>
                <h3 className="font-bold text-text-primary">Autonomous Sequences</h3>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded border border-green-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">play_circle</span> 3 Active
              </span>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="border border-border rounded-lg p-4 bg-black/5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Q3 Webinar Follow-up</h4>
                    <p className="text-xs text-text-secondary mt-1">Trigger: <span className="font-bold">"Webinar Attended"</span></p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span> ROI: 340%
                  </div>
                </div>
                
                {/* Sequence Nodes */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="size-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center border border-blue-200">
                      <span className="material-symbols-outlined text-[16px]">mail</span>
                    </div>
                    <span className="text-[10px] font-bold text-text-secondary">Email 1</span>
                  </div>
                  <div className="w-8 h-[2px] bg-border shrink-0 relative">
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] text-text-secondary whitespace-nowrap">AI Delay: 2h</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="size-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center border border-purple-200">
                      <span className="material-symbols-outlined text-[16px]">call</span>
                    </div>
                    <span className="text-[10px] font-bold text-text-secondary">SDR Call</span>
                  </div>
                  <div className="w-8 h-[2px] bg-border shrink-0 relative">
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] text-text-secondary whitespace-nowrap">If No Answer: 1d</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="size-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center border border-indigo-200">
                      <span className="material-symbols-outlined text-[16px]">mail</span>
                    </div>
                    <span className="text-[10px] font-bold text-text-secondary">Email 2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Spend Optimization */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">monetization_on</span>
                <h3 className="font-bold text-text-primary">AI Spend Optimization</h3>
              </div>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI monitors Open Rates, CTR, and Bounce Rates, automatically reallocating Total Spend to maximize Campaign ROI.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="border border-border rounded-lg p-3 text-center">
                <span className="text-xs text-text-secondary uppercase font-bold block mb-1">Avg Open Rate</span>
                <span className="text-xl font-black text-text-primary">42.5%</span>
              </div>
              <div className="border border-border rounded-lg p-3 text-center">
                <span className="text-xs text-text-secondary uppercase font-bold block mb-1">Avg CTR</span>
                <span className="text-xl font-black text-text-primary">8.2%</span>
              </div>
              <div className="border border-border rounded-lg p-3 text-center">
                <span className="text-xs text-text-secondary uppercase font-bold block mb-1">Bounce Rate</span>
                <span className="text-xl font-black text-emerald-600">1.1%</span>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 flex items-start gap-3">
              <span className="material-symbols-outlined text-indigo-600 mt-0.5">auto_awesome</span>
              <div>
                <h4 className="font-bold text-indigo-900 text-sm">Spend Reallocation Executed</h4>
                <p className="text-xs text-indigo-800 mt-1">Shifted $5,000 from "LinkedIn Cold Audience" (Low CTR: 1.2%) to "Retargeting Webinar Attendees" (High CTR: 12.5%). Predicted ROI increase: +18%.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Dynamic Segments */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">group_add</span>
              <h3 className="font-bold text-text-primary">Dynamic Segments</h3>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI continuously updates target audiences based on real-time behavior and firmographics.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-lg p-3 hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-text-primary text-sm">High-Intent Enterprise</h4>
                  <span className="text-xs font-bold text-primary">2,450</span>
                </div>
                <p className="text-[10px] text-text-secondary">Criteria: Rev &gt; $50M + Visited Pricing Page &gt; 2x</p>
              </div>
              <div className="border border-border rounded-lg p-3 hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-text-primary text-sm">Churn Risk Reactivation</h4>
                  <span className="text-xs font-bold text-primary">840</span>
                </div>
                <p className="text-[10px] text-text-secondary">Criteria: NPS &lt; 6 + Contract ends in 90 days</p>
              </div>
            </div>
          </div>

          {/* Compliance Guard */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-amber-600">gavel</span>
              <h3 className="font-bold text-amber-900">Compliance Guard</h3>
            </div>
            <p className="text-sm text-amber-800 mb-4 leading-relaxed">
              Strict enforcement of Opt-in/Opt-out timestamps across all channels.
            </p>
            <div className="bg-white border border-amber-200 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                <span className="text-xs font-bold text-text-primary">GDPR/CCPA Status</span>
              </div>
              <span className="text-xs font-bold text-green-600">100% Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
