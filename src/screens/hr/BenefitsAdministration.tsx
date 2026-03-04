import React from 'react';

export default function BenefitsAdministration() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Benefits Administration</h2>
          <p className="text-sm text-text-secondary mt-1">Manage employee benefits, open enrollment, and AI-driven plan recommendations.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span> Export Report
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Benefit Plan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* AI Insights Banner */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-start gap-3 shadow-sm">
            <span className="material-symbols-outlined text-indigo-600 mt-0.5">auto_awesome</span>
            <div className="flex-1">
              <h4 className="font-bold text-indigo-900 text-sm">AI Benefit Optimization</h4>
              <p className="text-xs text-indigo-800 mt-1">
                Based on employee demographics and usage patterns, introducing a High-Deductible Health Plan (HDHP) with HSA could save the company $120k annually while providing better options for younger employees.
              </p>
            </div>
          </div>

          {/* Active Benefit Plans */}
          <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between items-center bg-black/5">
              <h3 className="font-bold text-text-primary">Active Benefit Plans</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Plan Name</th>
                    <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Type</th>
                    <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Enrolled</th>
                    <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="hover:bg-black/5 transition-colors cursor-pointer">
                    <td className="p-4 font-bold text-text-primary text-sm">BlueCross PPO Standard</td>
                    <td className="p-4 text-xs text-text-secondary">Health Insurance</td>
                    <td className="p-4 text-sm font-medium">142</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Active</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-black/5 transition-colors cursor-pointer">
                    <td className="p-4 font-bold text-text-primary text-sm">Fidelity 401(k) Match</td>
                    <td className="p-4 text-xs text-text-secondary">Retirement</td>
                    <td className="p-4 text-sm font-medium">185</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Active</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-black/5 transition-colors cursor-pointer">
                    <td className="p-4 font-bold text-text-primary text-sm">Delta Dental Premier</td>
                    <td className="p-4 text-xs text-text-secondary">Dental</td>
                    <td className="p-4 text-sm font-medium">160</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Active</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4">Open Enrollment Status</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Completion Rate</span>
                <span className="font-bold text-emerald-600">85%</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-text-secondary mt-2">
                15 employees have not completed their enrollment. AI has sent automated reminders.
              </p>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">sync</span> Connected Modules
            </h3>
            <div className="flex flex-col gap-3">
              <div className="p-3 border border-border rounded-lg bg-black/5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-blue-500 text-[16px]">account_balance_wallet</span>
                  <span className="text-xs font-bold text-text-primary">Payroll</span>
                </div>
                <p className="text-[10px] text-text-secondary">Benefit deductions automatically sync with the next payroll run.</p>
              </div>
              <div className="p-3 border border-border rounded-lg bg-black/5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-purple-500 text-[16px]">handshake</span>
                  <span className="text-xs font-bold text-text-primary">Onboarding</span>
                </div>
                <p className="text-[10px] text-text-secondary">New hires are automatically enrolled in default plans after 30 days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
