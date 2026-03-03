import React from 'react';

export default function PerformanceAnalytics() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Executive Performance Analytics</h2>
          <p className="text-sm text-text-secondary mt-1">Review Cycle: FY2024 • Continuous Monitoring Enabled</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span> Export Report
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Review
          </button>
        </div>
      </div>

      <div className="flex gap-6 border-b border-border pb-2 text-sm font-bold text-text-secondary">
        <span className="text-primary border-b-2 border-primary pb-2 cursor-pointer flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">auto_awesome</span> AI Summary</span>
        <span className="hover:text-text-primary cursor-pointer flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">track_changes</span> OKR Tracker</span>
        <span className="hover:text-text-primary cursor-pointer flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">grid_view</span> Talent Matrix</span>
        <span className="hover:text-text-primary cursor-pointer flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">history</span> Growth Timeline</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* AI Bias Neutralizer */}
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-purple-600">psychology_alt</span>
              <h3 className="font-bold text-purple-900 text-lg">AI Bias Neutralizer</h3>
            </div>
            <p className="text-sm text-purple-800 mb-6">
              AI has analyzed peer feedback, filtering out emotional or biased language to synthesize pure performance themes for managers.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="bg-white border border-purple-200 rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">Original Feedback (Flagged)</span>
                </div>
                <p className="text-sm text-text-secondary italic mb-4">
                  "Sarah is always so aggressive in meetings and never lets anyone else talk. She's too bossy when we are trying to brainstorm."
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">AI Neutralized Theme</span>
                </div>
                <p className="text-sm text-text-primary font-medium">
                  Sarah demonstrates strong assertiveness in discussions but could improve active listening and create more space for peer contributions during brainstorming sessions.
                </p>
              </div>

              <div className="bg-white border border-purple-200 rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">Original Feedback (Flagged)</span>
                </div>
                <p className="text-sm text-text-secondary italic mb-4">
                  "He's a nice guy, always smiling, but honestly he's a bit slow and doesn't seem to get things done on time."
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">AI Neutralized Theme</span>
                </div>
                <p className="text-sm text-text-primary font-medium">
                  While he contributes positively to team morale, there are consistent opportunities for improvement regarding task execution speed and meeting deadlines.
                </p>
              </div>
            </div>
          </div>

          {/* AI-Synthesized Feedback Summary */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                <h3 className="font-bold text-text-primary">AI-Synthesized Feedback Summary</h3>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded border border-green-200">Updated 2h ago</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Primary Strengths</h4>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 text-green-600 p-1 rounded-full shrink-0">
                      <span className="material-symbols-outlined text-[14px]">check</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-text-primary text-sm">Strategic Resilience</h5>
                      <p className="text-xs text-text-secondary mt-1">Successfully pivoted the Cloud Expansion project during Q3 market volatility.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 text-green-600 p-1 rounded-full shrink-0">
                      <span className="material-symbols-outlined text-[14px]">check</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-text-primary text-sm">Mentorship Output</h5>
                      <p className="text-xs text-text-secondary mt-1">Highest direct-report satisfaction score in the Engineering department (4.9/5).</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Growth Opportunities</h4>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-amber-100 text-amber-600 p-1 rounded-full shrink-0">
                      <span className="material-symbols-outlined text-[14px]">priority_high</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-text-primary text-sm">Operational Delegation</h5>
                      <p className="text-xs text-text-secondary mt-1">Needs to empower middle management more during rapid sprint phases.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-amber-100 text-amber-600 p-1 rounded-full shrink-0">
                      <span className="material-symbols-outlined text-[14px]">priority_high</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-text-primary text-sm">Public Presence</h5>
                      <p className="text-xs text-text-secondary mt-1">Encouraged to represent the firm at more external industry forums.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black/5 rounded-xl p-4 border border-border text-sm text-text-secondary leading-relaxed">
              Based on <span className="font-bold text-text-primary">14 peer reviews</span> and <span className="font-bold text-text-primary">360° feedback metrics</span>, the overall sentiment is <span className="font-bold text-primary">Exceptionally Positive</span>. The candidate has consistently exceeded KPI benchmarks for the last 3 quarters, specifically in operational efficiency and team cohesion. AI analysis identifies a high correlation between their leadership and the 12% increase in departmental velocity.
            </div>
          </div>

          {/* OKR Tracker */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">rocket_launch</span>
                <h3 className="font-bold text-text-primary">OKR Tracker - Q4 2024</h3>
              </div>
              <button className="text-primary text-xs font-bold hover:underline cursor-pointer">View History</button>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Drive 25% Revenue Growth in EMEA</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Key Result: Acquire 15 Enterprise Logos</p>
                  </div>
                  <span className="font-bold text-primary">82%</span>
                </div>
                <div className="w-full bg-black/5 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Improve Engineering Velocity</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Key Result: Reduce PR cycle time by 30%</p>
                  </div>
                  <span className="font-bold text-amber-500">45%</span>
                </div>
                <div className="w-full bg-black/5 rounded-full h-2">
                  <div className="bg-amber-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Talent Retention Strategy</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Key Result: Zero attrition in core AI team</p>
                  </div>
                  <span className="font-bold text-green-600">100%</span>
                </div>
                <div className="w-full bg-black/5 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* 9-Box Talent Matrix */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-text-primary">9-Box Talent Matrix</h3>
              <span className="material-symbols-outlined text-text-secondary text-[18px] cursor-pointer">help</span>
            </div>
            
            <div className="relative aspect-square w-full max-w-[300px] mx-auto mb-6">
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold text-text-secondary tracking-widest uppercase">Potential</div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-text-secondary tracking-widest uppercase">Performance</div>
              
              <div className="grid grid-cols-3 grid-rows-3 w-full h-full gap-1">
                {/* Top Row */}
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Potential Gem</div>
                <div className="bg-primary/10 rounded flex items-center justify-center text-[10px] text-primary font-bold">High Flyer</div>
                <div className="bg-primary/20 border-2 border-primary rounded flex flex-col items-center justify-center text-[10px] text-primary font-black relative">
                  Star
                  <div className="absolute -top-2 -right-2 size-5 bg-primary text-white rounded-full flex items-center justify-center text-[10px]">1</div>
                </div>
                
                {/* Middle Row */}
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Inconsistent</div>
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Core Player</div>
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">High Performer</div>
                
                {/* Bottom Row */}
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Risk</div>
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Consistent</div>
                <div className="bg-black/5 rounded flex items-center justify-center text-[10px] text-text-secondary font-medium">Workhorse</div>
              </div>
            </div>

            <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Succession Readiness</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 text-green-600 p-1.5 rounded-lg shrink-0">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                </div>
                <div>
                  <h5 className="font-bold text-text-primary text-sm">Promotion Ready</h5>
                  <p className="text-xs text-text-secondary mt-0.5">Likely candidate for VP of Engineering</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-600 p-1.5 rounded-lg shrink-0">
                  <span className="material-symbols-outlined text-[16px]">groups</span>
                </div>
                <div>
                  <h5 className="font-bold text-text-primary text-sm">Leadership Pipeline</h5>
                  <p className="text-xs text-text-secondary mt-0.5">Ranked #1 in Internal Leadership cohort</p>
                </div>
              </div>
            </div>
          </div>

          {/* Retention Risk */}
          <div className="bg-primary rounded-xl p-6 shadow-sm text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-16 -mt-16"></div>
            <div className="flex justify-between items-center mb-4 relative z-10">
              <span className="material-symbols-outlined text-white">favorite</span>
              <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/30">Real-time Pulse</span>
            </div>
            <h3 className="text-3xl font-black mb-2 relative z-10">94% Retention Risk</h3>
            <p className="text-sm text-white/80 mb-6 relative z-10">High engagement score based on activity and feedback frequency.</p>
            <div className="w-full bg-black/20 rounded-full h-2 relative z-10">
              <div className="bg-white h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
