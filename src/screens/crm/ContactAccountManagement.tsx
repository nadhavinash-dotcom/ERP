import React from 'react';

export default function ContactAccountManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Contact & Account Management</h2>
          <p className="text-sm text-text-secondary mt-1">AI Auto-Profiler for inbound communications and firmographics.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">person_add</span> Add Contact
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* AI Auto-Profiler Inbox */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">mark_email_read</span>
                <h3 className="font-bold text-text-primary">Inbound Auto-Profiler</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Scanning Active
              </span>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="border border-border rounded-lg p-4 bg-black/5 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-text-secondary text-[18px]">mail</span>
                    <span className="text-sm font-bold text-text-primary">New Email Thread Detected</span>
                  </div>
                  <span className="text-xs text-text-secondary">10 mins ago</span>
                </div>
                <p className="text-xs text-text-secondary italic">"Hi team, I'm interested in upgrading our enterprise plan. Best, Michael Chang, VP of Engineering at TechFlow."</p>
                
                <div className="bg-white border border-indigo-200 rounded-lg p-3 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold mb-1">
                    <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Extracted Data
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><span className="text-text-secondary text-xs block">Name:</span> <span className="font-medium text-text-primary">Michael Chang</span></div>
                    <div><span className="text-text-secondary text-xs block">Job Title:</span> <span className="font-medium text-text-primary">VP of Engineering</span></div>
                    <div><span className="text-text-secondary text-xs block">Company:</span> <span className="font-medium text-text-primary">TechFlow</span></div>
                    <div><span className="text-text-secondary text-xs block">Pref. Contact:</span> <span className="font-medium text-text-primary">Email</span></div>
                  </div>
                  <div className="flex justify-end mt-2">
                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer">Auto-Create Contact</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Hierarchy */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">account_tree</span>
                <h3 className="font-bold text-text-primary">Account Hierarchy & Roll-up</h3>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-lg p-4 bg-surface">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-text-primary">
                    <span className="material-symbols-outlined text-text-secondary">domain</span>
                    TechFlow Global (Parent)
                  </div>
                  <span className="text-sm font-black text-emerald-600">Total ARR: $450,000</span>
                </div>
                <p className="text-xs text-text-secondary ml-8 mb-3">Global Account Manager: Sarah Jenkins</p>
                
                <div className="ml-8 flex flex-col gap-3 border-l-2 border-border pl-4">
                  <div className="border border-border rounded-lg p-3 bg-black/5 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 font-bold text-text-primary text-sm">
                        <span className="material-symbols-outlined text-text-secondary text-[18px]">business</span>
                        TechFlow North America (Subsidiary)
                      </div>
                      <p className="text-xs text-text-secondary ml-7 mt-1">ARR: $300,000 • 12 Contacts</p>
                    </div>
                    <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-200">AI Mapped</span>
                  </div>
                  
                  <div className="border border-border rounded-lg p-3 bg-black/5 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 font-bold text-text-primary text-sm">
                        <span className="material-symbols-outlined text-text-secondary text-[18px]">business</span>
                        TechFlow EMEA (Subsidiary)
                      </div>
                      <p className="text-xs text-text-secondary ml-7 mt-1">ARR: $150,000 • 8 Contacts</p>
                    </div>
                    <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-200">AI Mapped</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Firmographics Enrichment */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-indigo-600">travel_explore</span>
              <h3 className="font-bold text-indigo-900">Firmographics Enrichment</h3>
            </div>
            <p className="text-sm text-indigo-800 mb-4 leading-relaxed">
              AI automatically queries web data to populate missing company details and social URLs.
            </p>
            
            <div className="bg-white border border-indigo-200 rounded-lg p-4">
              <h4 className="font-bold text-text-primary text-sm mb-3">Recent Enrichments</h4>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <div>
                    <span className="text-xs font-bold text-text-primary block">Acme Corp</span>
                    <span className="text-[10px] text-text-secondary">Added Size: 1000-5000</span>
                  </div>
                  <span className="material-symbols-outlined text-green-500 text-[16px]">check_circle</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <div>
                    <span className="text-xs font-bold text-text-primary block">Globex Ltd</span>
                    <span className="text-[10px] text-text-secondary">Added Rev: $50M-$100M</span>
                  </div>
                  <span className="material-symbols-outlined text-green-500 text-[16px]">check_circle</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-text-primary block">Starlight Media</span>
                    <span className="text-[10px] text-text-secondary">Added LinkedIn URL</span>
                  </div>
                  <span className="material-symbols-outlined text-green-500 text-[16px]">check_circle</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
