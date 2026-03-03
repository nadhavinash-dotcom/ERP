import React, { useState } from 'react';

export default function Timesheet() {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'timesheet' | 'expenses'>('timesheet');

  const handleClockToggle = () => {
    if (isClockedIn) {
      setIsClockedIn(false);
      setClockInTime(null);
    } else {
      setIsClockedIn(true);
      setClockInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-text-primary">Timesheet & Expenses</h2>
            <p className="text-sm text-text-secondary mt-1">Track your hours, submit expenses, and sync with payroll.</p>
          </div>
        </div>

        <div className="flex gap-6 border-b border-border pb-2 text-sm font-bold text-text-secondary">
          <span 
            onClick={() => setActiveTab('timesheet')}
            className={`${activeTab === 'timesheet' ? 'text-primary border-b-2 border-primary' : 'hover:text-text-primary'} pb-2 cursor-pointer flex items-center gap-1`}
          >
            <span className="material-symbols-outlined text-[18px]">schedule</span> Time Tracking
          </span>
          <span 
            onClick={() => setActiveTab('expenses')}
            className={`${activeTab === 'expenses' ? 'text-primary border-b-2 border-primary' : 'hover:text-text-primary'} pb-2 cursor-pointer flex items-center gap-1`}
          >
            <span className="material-symbols-outlined text-[18px]">receipt_long</span> Expenses & Audits
          </span>
        </div>

        {activeTab === 'timesheet' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Clock In Widget */}
            <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
              <div className={`size-32 rounded-full flex items-center justify-center mb-4 border-4 transition-colors ${isClockedIn ? 'border-green-500 bg-green-50 text-green-600' : 'border-border bg-black/5 text-text-secondary'}`}>
                <span className="material-symbols-outlined text-5xl">{isClockedIn ? 'timer' : 'schedule'}</span>
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-1">{isClockedIn ? 'Clocked In' : 'Clocked Out'}</h3>
              <p className="text-sm text-text-secondary mb-6">
                {isClockedIn ? `Since ${clockInTime}` : 'Ready to start your day?'}
              </p>
              <button 
                onClick={handleClockToggle}
                className={`w-full py-3 rounded-lg text-sm font-bold transition-colors cursor-pointer ${isClockedIn ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-primary text-white hover:bg-primary-hover'}`}
              >
                {isClockedIn ? 'Clock Out' : 'Clock In'}
              </button>
            </div>

            {/* Weekly Summary */}
            <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-text-primary">Current Week</h3>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded border border-green-200 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">sync</span> Syncing to Payroll
                </span>
              </div>
              
              {/* AI Anomaly */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 mb-6 shadow-sm">
                <span className="material-symbols-outlined text-amber-600">auto_awesome</span>
                <div>
                  <h4 className="font-bold text-amber-900 text-sm">AI Timesheet Assistant</h4>
                  <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">It looks like you forgot to clock out yesterday. Based on your typical schedule and system activity, AI suggests <span className="font-bold">5:05 PM</span>. Would you like to apply this?</p>
                  <div className="flex gap-2 mt-3">
                    <button className="px-3 py-1.5 bg-amber-600 text-white rounded text-xs font-bold hover:bg-amber-700 transition-colors cursor-pointer">Apply Suggestion</button>
                    <button className="px-3 py-1.5 bg-white border border-amber-200 text-amber-700 rounded text-xs font-bold hover:bg-amber-50 transition-colors cursor-pointer">Edit Manually</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { day: 'Mon', date: 'Oct 21', in: '09:00 AM', out: '05:00 PM', total: '8h 00m', status: 'Approved' },
                  { day: 'Tue', date: 'Oct 22', in: '08:55 AM', out: '05:15 PM', total: '8h 20m', status: 'Approved' },
                  { day: 'Wed', date: 'Oct 23', in: '09:05 AM', out: 'Missing', total: '--', status: 'Action Required', alert: true },
                  { day: 'Thu', date: 'Oct 24', in: isClockedIn ? clockInTime : '--', out: '--', total: isClockedIn ? 'Active' : '--', status: isClockedIn ? 'In Progress' : 'Pending' },
                  { day: 'Fri', date: 'Oct 25', in: '--', out: '--', total: '--', status: 'Upcoming' },
                ].map((row, i) => (
                  <div key={i} className={`flex items-center justify-between p-3 border rounded-lg ${row.alert ? 'border-amber-300 bg-amber-50/30' : 'border-border bg-black/5'}`}>
                    <div className="flex items-center gap-4 w-1/3">
                      <div className="flex flex-col items-center justify-center bg-surface border border-border rounded p-1.5 min-w-[45px]">
                        <span className="text-[9px] font-bold text-text-secondary uppercase">{row.day}</span>
                        <span className="text-sm font-black text-text-primary">{row.date.split(' ')[1]}</span>
                      </div>
                      <span className={`text-xs font-bold ${row.alert ? 'text-amber-600' : 'text-text-secondary'}`}>{row.status}</span>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary uppercase font-bold">In</span>
                        <span className="font-medium text-text-primary">{row.in}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary uppercase font-bold">Out</span>
                        <span className={`font-medium ${row.out === 'Missing' ? 'text-amber-600 font-bold' : 'text-text-primary'}`}>{row.out}</span>
                      </div>
                    </div>
                    <div className="text-right w-1/5">
                      <span className="text-[10px] text-text-secondary uppercase font-bold block">Total</span>
                      <span className="font-bold text-text-primary">{row.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* AI Smart Audits */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-indigo-600">document_scanner</span>
                  <h3 className="font-bold text-indigo-900 text-lg">AI Smart Receipt Audit</h3>
                </div>
                <p className="text-sm text-indigo-800 mb-6">
                  Upload a receipt and AI will automatically extract details (OCR), categorize the expense, and flag potential policy violations or duplicates.
                </p>
                
                <div className="border-2 border-dashed border-indigo-300 rounded-xl p-8 flex flex-col items-center justify-center text-indigo-600 bg-white/50 hover:bg-white transition-colors cursor-pointer mb-6">
                  <span className="material-symbols-outlined text-4xl mb-2">cloud_upload</span>
                  <span className="font-bold text-sm">Drag & Drop Receipt Image</span>
                  <span className="text-xs opacity-70 mt-1">Supports JPG, PNG, PDF</span>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="bg-white border border-indigo-200 rounded-lg p-4 shadow-sm flex items-start gap-4">
                    <div className="bg-red-100 text-red-600 p-2 rounded-lg shrink-0">
                      <span className="material-symbols-outlined">warning</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-text-primary text-sm">Duplicate Receipt Detected</h4>
                        <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded">Action Required</span>
                      </div>
                      <p className="text-xs text-text-secondary mt-1 mb-3">
                        AI detected that this Uber receipt ($45.20 on Oct 12) was already submitted in Expense Report #EXP-2041.
                      </p>
                      <div className="flex gap-2">
                        <button className="px-3 py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                          View Original
                        </button>
                        <button className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded text-xs font-bold hover:bg-red-100 transition-colors cursor-pointer">
                          Discard Duplicate
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-indigo-200 rounded-lg p-4 shadow-sm flex items-start gap-4">
                    <div className="bg-green-100 text-green-600 p-2 rounded-lg shrink-0">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-text-primary text-sm">Auto-Filled: Client Dinner</h4>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded">Ready to Submit</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                        <div><span className="text-text-secondary">Merchant:</span> <span className="font-bold">Bistro 101</span></div>
                        <div><span className="text-text-secondary">Amount:</span> <span className="font-bold">$124.50</span></div>
                        <div><span className="text-text-secondary">Date:</span> <span className="font-bold">Oct 24, 2024</span></div>
                        <div><span className="text-text-secondary">Category:</span> <span className="font-bold">Meals & Ent.</span></div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-[10px] text-green-700 font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">verified</span> Compliant with T&E Policy
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {/* Recent Expenses */}
              <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-text-primary">Recent Submissions</h3>
                  <button className="text-primary text-xs font-bold hover:underline cursor-pointer">View All</button>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-black/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">flight</span></div>
                      <div>
                        <h4 className="font-bold text-text-primary text-sm">NYC Trip</h4>
                        <p className="text-xs text-text-secondary">Oct 15 • $845.00</p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Reimbursed</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-black/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 text-purple-600 p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">computer</span></div>
                      <div>
                        <h4 className="font-bold text-text-primary text-sm">Software Sub</h4>
                        <p className="text-xs text-text-secondary">Oct 20 • $49.99</p>
                      </div>
                    </div>
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Pending Approval</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
