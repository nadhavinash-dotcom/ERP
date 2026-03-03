import React from 'react';

export default function CoreHR() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Core HR & Employee Data</h2>
          <p className="text-sm text-text-secondary mt-1">Manage organizational structure, employee profiles, and documents.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">person_add</span> Add Employee
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Org Structure */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">account_tree</span>
                <h3 className="font-bold text-text-primary">Organizational Structure</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Auto-Updated
              </span>
            </div>
            
            <div className="flex flex-col gap-3">
              {/* Organization */}
              <div className="border border-border rounded-lg p-3 bg-black/5">
                <div className="flex items-center gap-2 font-bold text-text-primary">
                  <span className="material-symbols-outlined text-text-secondary">domain</span>
                  Global Umbrella Corp (Organization)
                </div>
                <p className="text-xs text-text-secondary ml-8 mt-1">Consolidated reporting & global policies.</p>
                
                {/* Company */}
                <div className="ml-8 mt-3 flex flex-col gap-3 border-l-2 border-border pl-4">
                  <div className="border border-border rounded-lg p-3 bg-surface">
                    <div className="flex items-center gap-2 font-bold text-text-primary text-sm">
                      <span className="material-symbols-outlined text-text-secondary text-[18px]">business</span>
                      North America LLC (Company)
                    </div>
                    <p className="text-xs text-text-secondary ml-7 mt-1">Independent legal entity • Tax ID: XX-XXXXXXX</p>
                    
                    {/* Department */}
                    <div className="ml-7 mt-3 flex flex-col gap-3 border-l-2 border-border pl-4">
                      <div className="border border-border rounded-lg p-3 bg-black/5">
                        <div className="flex items-center gap-2 font-bold text-text-primary text-sm">
                          <span className="material-symbols-outlined text-text-secondary text-[18px]">corporate_fare</span>
                          Engineering (Department)
                        </div>
                        <p className="text-xs text-text-secondary ml-7 mt-1">Cost Center: 4001 • Budget: $4.2M</p>
                        
                        {/* Team */}
                        <div className="ml-7 mt-3 flex flex-col gap-3 border-l-2 border-border pl-4">
                          <div className="border border-border rounded-lg p-3 bg-surface">
                            <div className="flex items-center gap-2 font-bold text-text-primary text-sm">
                              <span className="material-symbols-outlined text-text-secondary text-[18px]">groups</span>
                              Frontend Platform (Team)
                            </div>
                            <p className="text-xs text-text-secondary ml-7 mt-1">Execution Squad • 8 Members</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Document Management */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">folder_open</span>
                <h3 className="font-bold text-text-primary">Document Management</h3>
              </div>
              <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 mb-4 shadow-sm">
              <span className="material-symbols-outlined text-amber-600">warning</span>
              <div>
                <h4 className="font-bold text-amber-900 text-sm">Expiring Contracts Detected</h4>
                <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">AI has flagged 3 contractor agreements expiring in the next 30 days. Renewal workflows have been automatically triggered.</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-black/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">picture_as_pdf</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">J.Smith_Passport.pdf</h4>
                    <p className="text-xs text-text-secondary">Auto-categorized: ID Document • Scanned & Verified</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Valid</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-black/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">description</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">M.Johnson_Contract_2024.pdf</h4>
                    <p className="text-xs text-text-secondary">Auto-categorized: Employment Agreement</p>
                  </div>
                </div>
                <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Expiring Soon</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Employee Profile AI */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-indigo-600">auto_awesome</span>
              <h3 className="font-bold text-indigo-900">AI Profile Assistant</h3>
            </div>
            <p className="text-sm text-indigo-800 mb-4 leading-relaxed">
              Drop an ID or document here. AI will scan, extract data, auto-fill the employee profile, and verify authenticity.
            </p>
            <div className="border-2 border-dashed border-indigo-300 rounded-xl p-8 flex flex-col items-center justify-center text-indigo-600 bg-white/50 hover:bg-white transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-4xl mb-2">upload_file</span>
              <span className="font-bold text-sm">Drag & Drop ID/Passport</span>
              <span className="text-xs opacity-70 mt-1">PDF, JPG, PNG up to 10MB</span>
            </div>
          </div>

          {/* ESS Portal Activity */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">support_agent</span>
              <h3 className="font-bold text-text-primary">ESS Portal Activity</h3>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="bg-black/5 p-2 rounded-lg text-text-secondary mt-1"><span className="material-symbols-outlined text-[16px]">chat</span></div>
                <div>
                  <p className="text-sm text-text-primary font-medium">"I moved to a new address"</p>
                  <p className="text-xs text-text-secondary mt-1">AI Chatbot collected new address and auto-updated the database for <span className="font-bold">Sarah Jenkins</span>.</p>
                  <span className="text-[10px] text-text-secondary mt-1 block">10 mins ago</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-black/5 p-2 rounded-lg text-text-secondary mt-1"><span className="material-symbols-outlined text-[16px]">policy</span></div>
                <div>
                  <p className="text-sm text-text-primary font-medium">"What is the WFH policy?"</p>
                  <p className="text-xs text-text-secondary mt-1">AI Chatbot answered policy FAQ for <span className="font-bold">Mark Thompson</span>.</p>
                  <span className="text-[10px] text-text-secondary mt-1 block">1 hour ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
