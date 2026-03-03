import React from 'react';

export default function BillingQuotes() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Billing, Quotes & Renewals</h2>
          <p className="text-sm text-text-secondary mt-1">CPQ Engine, MRR updates, and AI-driven retention workflows.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">request_quote</span> Create Quote
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* CPQ Engine & MRR Updates */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">receipt_long</span>
                <h3 className="font-bold text-text-primary">CPQ Engine & E-Signatures</h3>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded border border-green-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">check_circle</span> Auto-MRR Sync Active
              </span>
            </div>
            
            <div className="flex flex-col gap-4">
              {/* Quote 1 */}
              <div className="border border-border rounded-lg p-4 bg-surface hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#QT-2024-892</span>
                    <span className="bg-blue-100 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded">Sent for E-Sign</span>
                  </div>
                  <span className="text-xs font-bold text-text-secondary">Exp: Oct 30</span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">TechFlow Enterprise Upgrade</h4>
                <p className="text-xs text-text-secondary mb-3">Line Items: 50x Enterprise Seats, 1x Implementation Package. Applied Taxes: 8.5%</p>
                
                <div className="bg-black/5 border border-border rounded-lg p-3 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-text-secondary uppercase font-bold">Total Value</span>
                    <span className="font-bold text-text-primary text-sm">$125,000 / yr</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">auto_awesome</span>
                    Pending MRR Update: <span className="font-bold text-emerald-600">+$10,416</span>
                  </div>
                </div>
              </div>

              {/* Quote 2 */}
              <div className="border border-border rounded-lg p-4 bg-green-50 hover:bg-green-100 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">#QT-2024-885</span>
                    <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">Signed Today</span>
                  </div>
                  <span className="text-xs font-bold text-text-secondary">Closed Won</span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">Globex Ltd Initial Contract</h4>
                <p className="text-xs text-text-secondary mb-3">Line Items: 20x Pro Seats. Applied Taxes: 0% (Exempt)</p>
                
                <div className="bg-white border border-green-200 rounded-lg p-3 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-text-secondary uppercase font-bold">Total Value</span>
                    <span className="font-bold text-text-primary text-sm">$48,000 / yr</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    MRR Updated: <span className="font-bold text-emerald-600">+$4,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* AI Retention & Renewals */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">autorenew</span>
              <h3 className="font-bold text-text-primary">AI Retention & Renewals</h3>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI calculates Churn Risk Scores and proactively triggers discount sequences before renewal dates.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* High Risk Account */}
              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-red-900 text-sm">Acme Corp</h4>
                  <span className="bg-red-100 text-red-700 border border-red-200 text-[10px] font-bold px-2 py-0.5 rounded">High Risk: 85%</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-red-800 mb-3">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Renewal Date: Nov 15 (14 days)
                </div>
                <div className="bg-white border border-red-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-text-primary">AI Action Triggered</span>
                    <span className="material-symbols-outlined text-[16px] text-indigo-600">auto_awesome</span>
                  </div>
                  <p className="text-[10px] text-text-secondary mb-2">Sent 15% discount offer sequence to prevent churn. Low usage detected in last 30 days.</p>
                  <button className="w-full py-1.5 bg-red-600 text-white rounded text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer">View Sequence</button>
                </div>
              </div>

              {/* Low Risk Auto-Renewal */}
              <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-green-900 text-sm">Starlight Media</h4>
                  <span className="bg-green-100 text-green-700 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded">Low Risk: 12%</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-800 mb-3">
                  <span className="material-symbols-outlined text-[14px]">event</span> Renewal Date: Nov 5 (4 days)
                </div>
                <div className="bg-white border border-green-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-text-primary">Auto-Renewal Scheduled</span>
                    <span className="material-symbols-outlined text-[16px] text-green-600">check_circle</span>
                  </div>
                  <p className="text-[10px] text-text-secondary">Will process $24,000 via stored Payment Gateway Token on Nov 5.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
