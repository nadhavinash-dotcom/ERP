import React from 'react';

export default function OfferOnboarding() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Offer & Onboarding Overview</h2>
          <p className="text-sm text-text-secondary mt-1">Manage the complete lifecycle of your new talent from letter generation to day one.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Offer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Offer Generation Rules */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">rule</span>
                <h3 className="font-bold text-text-primary">Offer Generation Rules</h3>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded border border-green-200">Active Pipeline</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="border border-border rounded-xl p-4 bg-black/5">
                <p className="text-xs text-text-secondary font-bold uppercase tracking-wider mb-1">Compensation Tier: L5</p>
                <h4 className="font-bold text-text-primary text-lg">Senior Software Engineer</h4>
                <div className="flex justify-between items-end mt-4">
                  <span className="text-sm text-text-secondary">Base Salary Range</span>
                  <span className="font-bold text-text-primary">$145k - $185k</span>
                </div>
                <div className="w-full bg-border rounded-full h-1.5 mt-2">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="border border-border rounded-xl p-4 bg-black/5">
                <p className="text-xs text-text-secondary font-bold uppercase tracking-wider mb-1">Location Multiplier</p>
                <h4 className="font-bold text-text-primary text-lg">San Francisco, CA</h4>
                <div className="flex items-center gap-2 mt-4 text-primary font-bold text-sm">
                  <span className="material-symbols-outlined text-[18px]">trending_up</span>
                  +15% Adjustment applied
                </div>
              </div>
            </div>

            <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Dynamic Rules Logic</h4>
            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-xl p-4 flex items-start gap-3 bg-surface shadow-sm">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined">stars</span>
                </div>
                <div>
                  <h5 className="font-bold text-text-primary text-sm">Automatic Equity Grant</h5>
                  <p className="text-xs text-text-secondary mt-1">If Role = Engineering AND Level &gt; 4, then grant $50k initial RSU package (4yr vest).</p>
                </div>
              </div>
              <div className="border border-border rounded-xl p-4 flex items-start gap-3 bg-surface shadow-sm opacity-60">
                <div className="bg-black/5 text-text-secondary p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h5 className="font-bold text-text-primary text-sm">Relocation Stipend</h5>
                  <p className="text-xs text-text-secondary mt-1">If Candidate_Distance &gt; 50 miles, then offer $5,000 relocation bonus.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
              <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 cursor-pointer transition-colors">
                Preview Template
              </button>
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
                <span className="material-symbols-outlined text-[18px]">description</span> Generate Package
              </button>
            </div>
          </div>

          {/* New Hire Onboarding */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">check_box</span>
              <h3 className="font-bold text-text-primary">New Hire Onboarding: Alex Rivera</h3>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-text-secondary">Onboarding Progress</span>
                <span className="font-bold text-primary">68%</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-xl p-4 flex items-center justify-between bg-surface shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 text-green-600 p-1 rounded">
                    <span className="material-symbols-outlined text-[20px]">check</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-text-primary text-sm">IT Provisioning</h5>
                    <p className="text-xs text-text-secondary mt-0.5">MacBook Pro, Monitor, and Peripherals shipped via FedEx</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded border border-green-200">Completed</span>
              </div>
              <div className="border border-border rounded-xl p-4 flex items-center justify-between bg-surface shadow-sm border-l-4 border-l-primary">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 text-primary p-1 rounded">
                    <span className="material-symbols-outlined text-[20px]">pending</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-text-primary text-sm">Background Check</h5>
                    <p className="text-xs text-text-secondary mt-0.5">Pending verification from Checkr API</p>
                  </div>
                </div>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded border border-primary/20">In Progress</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Portal Preview */}
          <div className="bg-[#0f172a] rounded-xl overflow-hidden shadow-sm flex flex-col text-white">
            <div className="p-6 border-b border-white/10 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">visibility</span>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Portal Preview</h3>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h2 className="text-2xl font-black mb-2">Welcome, Alex!</h2>
              <p className="text-sm text-slate-400 mb-8">We're excited to have you on the team.</p>
              
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Your First Day Agenda</h4>
              <div className="relative border-l border-white/10 ml-2 flex flex-col gap-6 mb-8">
                <div className="relative pl-6">
                  <span className="absolute -left-[5px] top-1 size-2.5 bg-primary rounded-full"></span>
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-slate-400 w-12 shrink-0">09:00 AM</span>
                    <div>
                      <h5 className="font-bold text-sm">Kickoff Meeting</h5>
                      <p className="text-xs text-slate-400 mt-1">Introduction to the Core Team</p>
                    </div>
                  </div>
                </div>
                <div className="relative pl-6">
                  <span className="absolute -left-[5px] top-1 size-2.5 bg-primary rounded-full"></span>
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-slate-400 w-12 shrink-0">11:00 AM</span>
                    <div>
                      <h5 className="font-bold text-sm">IT Orientation</h5>
                      <p className="text-xs text-slate-400 mt-1">Security & Workspace Setup</p>
                    </div>
                  </div>
                </div>
                <div className="relative pl-6">
                  <span className="absolute -left-[5px] top-1 size-2.5 bg-primary rounded-full"></span>
                  <div className="flex gap-4">
                    <span className="text-xs font-bold text-slate-400 w-12 shrink-0">12:30 PM</span>
                    <div>
                      <h5 className="font-bold text-sm">Team Lunch</h5>
                      <p className="text-xs text-slate-400 mt-1">Location: The Green Room</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/10 mt-auto">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Your Onboarding Buddy</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-orange-200"></div>
                    <div>
                      <h5 className="font-bold text-sm">Jordan Smith</h5>
                      <p className="text-xs text-slate-400">Lead Architect</p>
                    </div>
                  </div>
                  <button className="size-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                  </button>
                </div>
              </div>
              
              <button className="w-full mt-4 py-3 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center justify-center gap-2 cursor-pointer transition-colors">
                Complete Paperwork <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Hiring Velocity */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-6">Hiring Velocity</h3>
            <div className="flex items-end gap-2 h-32">
              {[40, 60, 80, 100, 70, 50].map((h, i) => (
                <div key={i} className={`flex-1 rounded-t-md ${i === 3 ? 'bg-primary' : 'bg-primary/20'}`} style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
