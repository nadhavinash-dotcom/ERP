import React, { useState } from 'react';

export default function LeaveManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Leave & Attendance</h2>
          <p className="text-sm text-text-secondary mt-1">AI-optimized accruals, customizable policies, and automated approvals.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">settings</span> Policy Settings
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> Add Holiday
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">On Leave Today</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">4.2% of Org</span>
          </div>
          <div className="text-3xl font-black text-text-primary">52</div>
          <div className="text-xs text-text-secondary mt-1">Across all departments</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Pending Requests</span>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">Action Req.</span>
          </div>
          <div className="text-3xl font-black text-text-primary">14</div>
          <div className="text-xs text-text-secondary mt-1">8 auto-approved by AI</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Avg Accrual Balance</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Healthy</span>
          </div>
          <div className="text-3xl font-black text-text-primary">12.5 Days</div>
          <div className="text-xs text-text-secondary mt-1">Per employee average</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Upcoming Holiday</span>
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">In 12 Days</span>
          </div>
          <div className="text-3xl font-black text-text-primary">Nov 28</div>
          <div className="text-xs text-text-secondary mt-1">Thanksgiving (US)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: AI Insights & Pending Requests */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* AI Leave Predictor */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-indigo-600">auto_awesome</span>
              <h3 className="font-bold text-indigo-900 text-lg">AI Leave Predictor & Auto-Approval</h3>
            </div>
            <p className="text-sm text-indigo-800 mb-4">
              AI predicts a <span className="font-bold">25% spike</span> in PTO requests next month due to school holidays. The system has automatically approved 8 low-risk requests and flagged 3 potential coverage gaps in the Engineering department.
            </p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors cursor-pointer shadow-sm">
                Review Coverage Gaps
              </button>
              <button className="px-4 py-2 bg-white border border-indigo-200 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors cursor-pointer">
                Adjust Auto-Approve Rules
              </button>
            </div>
          </div>

          {/* Pending Requests */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-text-primary">Leave Requests</h3>
              <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
            </div>
            
            <div className="flex flex-col gap-4">
              {/* Request 1 */}
              <div className="border border-border rounded-xl p-4 flex items-start justify-between bg-surface shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-black/10 overflow-hidden shrink-0">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTDtN5ZTIfj35tZgJSIjGQnS75rQjDs8HUJui9v6mNRgg57oHPzeTfT66rf3lTiItDcdQEsRZDPrBVpsgA5Q_UVvThnsX_7nPFgUFFqje9Og_vJUAVXwur5hqgD1A31asjP2CbowTN74O28UrlALviiem8cEft9gb3V5AtCtRXf-S_mDMTP6wNak5ASJPdKc06WajJHrFMfN1nNoeqoKHkoCYB48FT9eaKJZ9iWsAN4_v8N-qOAQ3Dm-uDmfjxncEv1ofdBxMHlw" alt="Alex Rivera" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Alex Rivera</h4>
                    <p className="text-xs text-text-secondary mb-1">Dec 20 - Dec 27 (5 Days PTO)</p>
                    <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">
                      <span className="material-symbols-outlined text-[12px]">warning</span> AI Flag: 3 others on leave
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 border border-border rounded text-xs font-bold text-text-secondary hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer">
                    Deny
                  </button>
                  <button className="px-3 py-1.5 bg-primary text-white rounded text-xs font-bold hover:bg-primary-hover transition-colors cursor-pointer">
                    Approve
                  </button>
                </div>
              </div>

              {/* Request 2 */}
              <div className="border border-border rounded-xl p-4 flex items-start justify-between bg-surface shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-black/10 overflow-hidden shrink-0">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcIgDOVXYgXt6lkb_9371WcBhTpulyfJZBSnzeI70kvhYgXztj-S7ljYOauCYX_vG3FKyAo_IMTnYfSJbl20ukxgIRyF83HeDh1zj-vww8pPhGTLR6J-a-NO7qlNpTHG0eUJ7LmF3VeEWceu-Og-QhYdJpwml8f-V-O7KqBsSvjFWpWimPLGf2SpEKf-u8qmYt8iJNvvn4vcO8G384ABBBxIeumhlzXmK2DQZ7zWDf0oZ2ClFTGntgCdp263atBe5G_LcOQnYnUw" alt="Sam Chen" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Sam Chen</h4>
                    <p className="text-xs text-text-secondary mb-1">Nov 15 (1 Day Sick Leave)</p>
                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">
                      <span className="material-symbols-outlined text-[12px]">check_circle</span> AI Auto-Approved
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors cursor-pointer">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Policies & Holidays */}
        <div className="flex flex-col gap-6">
          {/* Customizable Leave Rules & Accruals */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-text-primary">Leave Policies & Accruals</h3>
              <span className="material-symbols-outlined text-text-secondary text-[18px] cursor-pointer">edit</span>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="border-l-4 border-primary bg-black/5 p-3 rounded-r-lg">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-text-primary text-sm">Standard PTO (Tier 1)</h4>
                  <span className="text-xs font-bold text-primary">15 Days/Yr</span>
                </div>
                <p className="text-xs text-text-secondary">Accrual: 1.25 days per month. Max carryover: 5 days.</p>
              </div>
              
              <div className="border-l-4 border-green-500 bg-black/5 p-3 rounded-r-lg">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-text-primary text-sm">Sick Leave</h4>
                  <span className="text-xs font-bold text-green-600">7 Days/Yr</span>
                </div>
                <p className="text-xs text-text-secondary">Accrual: Upfront on Jan 1st. No carryover.</p>
              </div>

              <div className="border-l-4 border-purple-500 bg-black/5 p-3 rounded-r-lg">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-text-primary text-sm">Parental Leave</h4>
                  <span className="text-xs font-bold text-purple-600">12 Weeks</span>
                </div>
                <p className="text-xs text-text-secondary">100% paid. Available after 6 months tenure.</p>
              </div>
            </div>
            <button className="w-full mt-4 py-2 border border-dashed border-border rounded-lg text-sm font-bold text-text-secondary hover:text-primary hover:border-primary transition-colors cursor-pointer">
              + Create New Policy
            </button>
          </div>

          {/* Defined Company Holidays */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-text-primary mb-4">Company Holidays (US)</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-surface shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center bg-black/5 rounded p-2 min-w-[50px]">
                    <span className="text-[10px] font-bold text-text-secondary uppercase">Nov</span>
                    <span className="text-lg font-black text-text-primary">28</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Thanksgiving Day</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Thursday</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-surface shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center bg-black/5 rounded p-2 min-w-[50px]">
                    <span className="text-[10px] font-bold text-text-secondary uppercase">Nov</span>
                    <span className="text-lg font-black text-text-primary">29</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Day After Thanksgiving</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Friday</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-surface shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center bg-black/5 rounded p-2 min-w-[50px]">
                    <span className="text-[10px] font-bold text-text-secondary uppercase">Dec</span>
                    <span className="text-lg font-black text-text-primary">25</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Christmas Day</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Wednesday</p>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 text-primary text-sm font-bold hover:underline cursor-pointer text-center">
              View Full Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
