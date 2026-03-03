import React, { useState } from 'react';
import { useRegion } from '../context/RegionContext';

export default function Finance() {
  const [activeTab, setActiveTab] = useState('General Ledger');
  const { region, currencySymbol } = useRegion();

  const tabs = [
    { name: 'General Ledger', icon: 'menu_book', title: 'Intelligent General Ledger' },
    { name: 'Accounts Payable', icon: 'credit_card', title: 'AP Automation' },
    { name: 'Accounts Receivable', icon: 'receipt_long', title: 'AR & Collections' },
    { name: 'Tax & Compliance', icon: 'gavel', title: 'Global Tax & Compliance' },
    { name: 'FP&A', icon: 'trending_up', title: 'Financial Planning & Analysis' },
    { name: 'Treasury & Cash', icon: 'account_balance', title: 'Treasury & Cash Management' },
    { name: 'Risk & Audit', icon: 'security', title: 'Risk, Fraud & Continuous Audit' },
    { name: 'Revenue Recognition', icon: 'price_check', title: 'Smart Revenue Recognition' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'General Ledger':
        return (
          <div className="flex flex-col gap-6">
            {/* AI Banner */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-purple-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <div className="flex-1">
                <h3 className="text-purple-900 font-bold text-lg">Intelligent GL Active</h3>
                <p className="text-purple-800 text-sm mt-1">
                  AI is continuously scanning millions of transactions. 14 anomalies detected today. Manual journal entries are being automated, accelerating month-end close by an estimated 3 days.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    Review Anomalies (14)
                  </button>
                  <button className="bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer">
                    View Auto-Entries
                  </button>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Transactions Scanned</p>
                <p className="text-text-primary text-2xl font-black">2.4M</p>
                <p className="text-emerald-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span> Real-time
                </p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Anomalies Detected</p>
                <p className="text-text-primary text-2xl font-black">14</p>
                <p className="text-amber-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Requires Review
                </p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Auto-Reconciled</p>
                <p className="text-text-primary text-2xl font-black">99.8%</p>
                <p className="text-emerald-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span> +0.5% vs last month
                </p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Est. Close Time</p>
                <p className="text-text-primary text-2xl font-black">2 Days</p>
                <p className="text-emerald-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">speed</span> 60% Faster
                </p>
              </div>
            </div>

            {/* Recent Anomalies Table */}
            <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-border flex justify-between items-center bg-black/5">
                <h3 className="text-text-primary font-bold">Recent Anomalies Flagged by AI</h3>
                <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border text-text-secondary text-xs uppercase tracking-wider">
                      <th className="p-4 font-medium">Transaction ID</th>
                      <th className="p-4 font-medium">Date</th>
                      <th className="p-4 font-medium">Account</th>
                      <th className="p-4 font-medium">Amount</th>
                      <th className="p-4 font-medium">AI Confidence</th>
                      <th className="p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-border hover:bg-black/5 transition-colors">
                      <td className="p-4 font-mono text-text-primary">TXN-8923</td>
                      <td className="p-4 text-text-secondary">Oct 24, 2024</td>
                      <td className="p-4 text-text-primary">6100 - Marketing Exp</td>
                      <td className="p-4 font-bold text-text-primary">{currencySymbol}45,200.00</td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-100 text-red-700 text-xs font-bold border border-red-200">
                          98% Anomaly
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-primary font-bold hover:underline cursor-pointer">Review</button>
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-black/5 transition-colors">
                      <td className="p-4 font-mono text-text-primary">TXN-8915</td>
                      <td className="p-4 text-text-secondary">Oct 24, 2024</td>
                      <td className="p-4 text-text-primary">4000 - Revenue</td>
                      <td className="p-4 font-bold text-text-primary">{currencySymbol}1,250.00</td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-100 text-amber-700 text-xs font-bold border border-amber-200">
                          85% Anomaly
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-primary font-bold hover:underline cursor-pointer">Review</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case 'Accounts Payable':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-blue-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">document_scanner</span>
              </div>
              <div className="flex-1">
                <h3 className="text-blue-900 font-bold text-lg">AP Automation Active</h3>
                <p className="text-blue-800 text-sm mt-1">
                  AI is extracting invoice data and performing autonomous three-way matching with purchase orders. 94% of invoices processed straight-through today.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    Route Exceptions (72)
                  </button>
                </div>
              </div>
            </div>
            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Invoices Processed</p>
                <p className="text-text-primary text-2xl font-black">1,205</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">3-Way Match Success</p>
                <p className="text-text-primary text-2xl font-black">94%</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Exceptions</p>
                <p className="text-text-primary text-2xl font-black">72</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Avg Processing Time</p>
                <p className="text-text-primary text-2xl font-black">1.2s</p>
              </div>
            </div>
          </div>
        );
      case 'Accounts Receivable':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-emerald-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">query_stats</span>
              </div>
              <div className="flex-1">
                <h3 className="text-emerald-900 font-bold text-lg">Predictive Collections Active</h3>
                <p className="text-emerald-800 text-sm mt-1">
                  Predictive models forecast {currencySymbol}850k in late payments this week. Autonomous, personalized dunning workflows have been triggered to improve cash flow.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    View At-Risk Accounts
                  </button>
                </div>
              </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Outstanding AR</p>
                <p className="text-text-primary text-2xl font-black">{currencySymbol}4.2M</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Predicted Late</p>
                <p className="text-text-primary text-2xl font-black">{currencySymbol}850k</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Active Dunning</p>
                <p className="text-text-primary text-2xl font-black">45</p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Cash Flow Impact</p>
                <p className="text-emerald-600 text-2xl font-black">+12%</p>
              </div>
            </div>
          </div>
        );
      case 'Tax & Compliance':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-orange-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">gavel</span>
              </div>
              <div className="flex-1">
                <h3 className="text-orange-900 font-bold text-lg">AI Compliance Engine Active</h3>
                <p className="text-orange-800 text-sm mt-1">
                  {region === 'india' 
                    ? 'AI is monitoring GSTIN validation, TDS deductions, and e-invoicing compliance in real-time. 2 missing GSTINs flagged.'
                    : 'AI is monitoring global VAT/Sales Tax compliance, cross-border nexus thresholds, and localized reporting requirements.'}
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    {region === 'india' ? 'Review GST Exceptions' : 'Review Tax Nexus Alerts'}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">
                  {region === 'india' ? 'GST Liability (Current Month)' : 'Global Tax Liability'}
                </p>
                <p className="text-text-primary text-2xl font-black">{currencySymbol}142,500</p>
                <p className="text-emerald-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span> Fully Reconciled
                </p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">
                  {region === 'india' ? 'TDS Payable' : 'Withholding Tax'}
                </p>
                <p className="text-text-primary text-2xl font-black">{currencySymbol}28,400</p>
                <p className="text-amber-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span> Due in 5 Days
                </p>
              </div>
              <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-1">Compliance Score</p>
                <p className="text-text-primary text-2xl font-black">98.5%</p>
                <p className="text-emerald-600 text-xs font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span> Low Risk
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-border flex justify-between items-center bg-black/5">
                <h3 className="text-text-primary font-bold">Pending Compliance Actions</h3>
              </div>
              <div className="p-0">
                {region === 'india' ? (
                  <div className="flex flex-col">
                    <div className="p-4 border-b border-border flex justify-between items-center hover:bg-black/5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-amber-500">warning</span>
                        <div>
                          <p className="text-sm font-bold text-text-primary">GSTR-1 Filing Due</p>
                          <p className="text-xs text-text-secondary">Due by 11th of next month. AI has auto-reconciled 98% of B2B invoices.</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded hover:bg-primary-hover cursor-pointer">Review & File</button>
                    </div>
                    <div className="p-4 flex justify-between items-center hover:bg-black/5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-red-500">error</span>
                        <div>
                          <p className="text-sm font-bold text-text-primary">Invalid Vendor GSTIN</p>
                          <p className="text-xs text-text-secondary">Vendor "TechFlow Systems" GSTIN format mismatch detected by AI.</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 border border-border text-text-primary text-xs font-bold rounded hover:bg-black/5 cursor-pointer">Fix Issue</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col">
                    <div className="p-4 border-b border-border flex justify-between items-center hover:bg-black/5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-amber-500">warning</span>
                        <div>
                          <p className="text-sm font-bold text-text-primary">EU VAT MOSS Return</p>
                          <p className="text-xs text-text-secondary">Quarterly filing due in 14 days. AI has aggregated sales across 5 member states.</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded hover:bg-primary-hover cursor-pointer">Review & File</button>
                    </div>
                    <div className="p-4 flex justify-between items-center hover:bg-black/5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-blue-500">info</span>
                        <div>
                          <p className="text-sm font-bold text-text-primary">Economic Nexus Threshold Approaching</p>
                          <p className="text-xs text-text-secondary">Sales in California have reached 90% of the $500k nexus threshold.</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 border border-border text-text-primary text-xs font-bold rounded hover:bg-black/5 cursor-pointer">View Details</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'FP&A':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-indigo-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">insights</span>
              </div>
              <div className="flex-1">
                <h3 className="text-indigo-900 font-bold text-lg">ML Forecasting Active</h3>
                <p className="text-indigo-800 text-sm mt-1">
                  Machine learning is generating real-time rolling forecasts and variance analysis by processing historical data and external market signals.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    View Q4 Forecast
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Treasury & Cash':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-cyan-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">account_balance</span>
              </div>
              <div className="flex-1">
                <h3 className="text-cyan-900 font-bold text-lg">AI Treasury Agents Active</h3>
                <p className="text-cyan-800 text-sm mt-1">
                  AI agents are predicting daily liquidity needs and automating complex, high-volume bank reconciliations with 99.9% accuracy.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    Liquidity Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Risk & Audit':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-red-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">gpp_maybe</span>
              </div>
              <div className="flex-1">
                <h3 className="text-red-900 font-bold text-lg">Continuous Audit Active</h3>
                <p className="text-red-800 text-sm mt-1">
                  Real-time algorithms are flagging duplicate invoices, suspicious expenses, and policy violations before funds are disbursed. 3 risks flagged today.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    Review Flagged Items
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Revenue Recognition':
        return (
          <div className="flex flex-col gap-6">
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-5 flex items-start gap-4 shadow-sm">
              <div className="bg-teal-600 text-white p-2 rounded-lg shrink-0 mt-1">
                <span className="material-symbols-outlined">price_check</span>
              </div>
              <div className="flex-1">
                <h3 className="text-teal-900 font-bold text-lg">Smart RevRec Active</h3>
                <p className="text-teal-800 text-sm mt-1">
                  AI is automatically categorizing and recognizing revenue across complex, multi-year contracts to ensure strict compliance with ASC 606.
                </p>
                <div className="flex gap-3 mt-3">
                  <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm cursor-pointer">
                    View Compliance Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-4">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Finance Management</h1>
          <p className="text-text-secondary text-base font-normal">Comprehensive financial control and reporting powered by AI.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b-2 border-border overflow-x-auto custom-scrollbar pb-[-2px]">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 pb-3 px-1 whitespace-nowrap transition-colors cursor-pointer border-b-2 -mb-[2px] ${
                activeTab === tab.name
                  ? 'border-primary text-primary font-bold'
                  : 'border-transparent text-text-secondary hover:text-text-primary font-medium'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              <span className="text-sm">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col gap-6 mt-4">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
