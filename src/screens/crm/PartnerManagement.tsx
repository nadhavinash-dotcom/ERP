import React from 'react';

export default function PartnerManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Partner Relationship Management</h2>
          <p className="text-sm text-text-secondary mt-1">Channel management, deal registration, and automated payouts.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">handshake</span> Add Partner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Deal Registration & Conflict Prevention */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">how_to_reg</span>
                <h3 className="font-bold text-text-primary">Deal Registration & Conflict Prevention</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Conflict Check
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI instantly logs Partner IDs, checks tiers, and sets Registered Deal Expirations to prevent internal channel conflict.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* Registered Deal 1 */}
              <div className="border border-border rounded-lg p-4 bg-surface hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#PRT-DEAL-104</span>
                    <span className="bg-green-100 text-green-700 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded">Approved</span>
                  </div>
                  <span className="text-xs font-bold text-text-secondary">Exp: Jan 15, 2025 (90 Days)</span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">Globex Ltd Expansion</h4>
                <p className="text-xs text-text-secondary mb-3">Submitted by: <span className="font-bold">TechSolutions Inc (Gold Tier)</span></p>
                
                <div className="bg-black/5 border border-border rounded-lg p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">auto_awesome</span>
                    AI Check: <span className="font-bold text-emerald-600">No Conflict Found</span>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">View Deal</button>
                </div>
              </div>

              {/* Registered Deal 2 (Conflict) */}
              <div className="border border-red-200 rounded-lg p-4 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#PRT-DEAL-105</span>
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">Conflict Detected</span>
                  </div>
                  <span className="text-xs font-bold text-red-600">Action Required</span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">Starlight Media New Logo</h4>
                <p className="text-xs text-text-secondary mb-3">Submitted by: <span className="font-bold">CloudIntegrators (Silver Tier)</span></p>
                
                <div className="bg-white border border-red-200 rounded-lg p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-red-800">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                    AI Check: <span className="font-bold">Active internal opportunity found (Owner: Sarah Jenkins)</span>
                  </div>
                  <button className="text-xs font-bold text-red-600 hover:underline">Resolve</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Automated Payouts & Co-op Funds */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">payments</span>
              <h3 className="font-bold text-text-primary">Automated Payouts & Co-op Funds</h3>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              Upon closing, AI auto-calculates Commission Rates (%) and credits Co-op Marketing Fund Balances.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* Partner 1 Payout */}
              <div className="border border-border rounded-lg p-4 bg-surface">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-text-primary text-sm">TechSolutions Inc</h4>
                  <span className="bg-amber-100 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded">Gold Tier (20%)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary mb-3">
                  <span className="material-symbols-outlined text-[14px] text-green-600">check_circle</span> Closed Deal: Acme Corp ($100k)
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-green-900">Commission Calculated</span>
                    <span className="font-black text-green-700">$20,000</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-green-200 pt-2 mt-2">
                    <span className="text-[10px] text-green-800">Co-op Fund Credit (5%)</span>
                    <span className="font-bold text-green-700">+$1,000</span>
                  </div>
                </div>
              </div>

              {/* Partner 2 Payout */}
              <div className="border border-border rounded-lg p-4 bg-surface">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-text-primary text-sm">CloudIntegrators</h4>
                  <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded">Silver Tier (15%)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary mb-3">
                  <span className="material-symbols-outlined text-[14px] text-green-600">check_circle</span> Closed Deal: Beta LLC ($50k)
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-green-900">Commission Calculated</span>
                    <span className="font-black text-green-700">$7,500</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-green-200 pt-2 mt-2">
                    <span className="text-[10px] text-green-800">Co-op Fund Credit (3%)</span>
                    <span className="font-bold text-green-700">+$225</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
