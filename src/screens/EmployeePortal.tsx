import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const leaveData = [
  { name: 'Used PTO', value: 8, color: '#8884d8' },
  { name: 'Remaining PTO', value: 12, color: '#e5e7eb' },
];

export default function EmployeePortal() {
  const [isClockedIn, setIsClockedIn] = useState(false);

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Welcome back, Sarah</h1>
            <p className="text-text-secondary text-base font-normal mt-1">Here is what's happening today.</p>
          </div>
        </div>

        {/* Top Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Action Center */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">bolt</span>
              <h3 className="font-bold text-text-primary">Action Center</h3>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <button 
                onClick={() => setIsClockedIn(!isClockedIn)}
                className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm ${
                  isClockedIn 
                    ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100' 
                    : 'bg-primary text-white hover:bg-primary-hover'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isClockedIn ? 'timer_off' : 'timer'}
                </span>
                {isClockedIn ? 'Web Clock Out' : 'Web Clock In'}
              </button>
              {isClockedIn && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-bold text-green-700">Clocked In (Since 8:58 AM)</span>
                </div>
              )}
              <div className="mt-auto border-t border-border pt-4">
                <h4 className="text-xs font-bold text-text-secondary uppercase mb-2">Pending Tasks</h4>
                <div className="flex items-center justify-between bg-amber-50 border border-amber-200 p-2 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber-600 text-[16px]">warning</span>
                    <span className="text-xs font-bold text-amber-900">Sign updated IT policy</span>
                  </div>
                  <span className="material-symbols-outlined text-amber-600 text-[16px]">chevron_right</span>
                </div>
              </div>
            </div>
          </div>

          {/* My Wallet */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                <h3 className="font-bold text-text-primary">My Wallet</h3>
              </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex items-center gap-4">
                <div className="size-16 shrink-0 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={leaveData}
                        cx="50%"
                        cy="50%"
                        innerRadius={20}
                        outerRadius={30}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        {leaveData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-[10px] font-bold text-text-primary">12</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary">Leave Balance</h4>
                  <p className="text-xs text-text-secondary">12 PTO days remaining</p>
                </div>
              </div>
              
              <div className="border-t border-border pt-4 mt-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-text-secondary">Latest Payslip (Oct)</span>
                  <button className="text-primary text-xs font-bold hover:underline cursor-pointer flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">download</span> Download
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-secondary">Tax Declaration</span>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-200">Submitted</span>
                </div>
              </div>
            </div>
          </div>

          {/* My Growth */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">trending_up</span>
                <h3 className="font-bold text-text-primary">My Growth</h3>
              </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase mb-2">Current Sprint OKRs</h4>
                <div className="flex flex-col gap-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-text-primary">Launch Q4 Campaign</span>
                      <span className="font-bold text-text-primary">75%</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-text-primary">Reduce Churn by 2%</span>
                      <span className="font-bold text-text-primary">40%</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-border pt-4 mt-auto">
                <h4 className="text-xs font-bold text-text-secondary uppercase mb-2">Recent Feedback Badges</h4>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1 bg-blue-50 border border-blue-200 text-blue-700 px-2 py-1 rounded-lg text-xs font-bold" title="Team Player">
                    <span className="material-symbols-outlined text-[14px]">group</span>
                    <span>Team Player</span>
                  </div>
                  <div className="flex items-center gap-1 bg-purple-50 border border-purple-200 text-purple-700 px-2 py-1 rounded-lg text-xs font-bold" title="Innovator">
                    <span className="material-symbols-outlined text-[14px]">lightbulb</span>
                    <span>Innovator</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Learning */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">school</span>
                <h3 className="font-bold text-text-primary">My Learning</h3>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="border border-border rounded-lg p-4 flex items-start gap-4 hover:border-primary/50 transition-colors cursor-pointer">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><span className="material-symbols-outlined">play_circle</span></div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-text-primary text-sm">Leadership Fundamentals</h4>
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Due in 5 days</span>
                  </div>
                  <p className="text-xs text-text-secondary mb-3">Assigned by HR • 4h 00m</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-black/5 rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <span className="text-xs font-bold text-text-secondary">45%</span>
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4 flex items-start gap-4 hover:border-primary/50 transition-colors cursor-pointer">
                <div className="bg-red-100 text-red-600 p-3 rounded-lg"><span className="material-symbols-outlined">gavel</span></div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-text-primary text-sm">Data Privacy & Security 2024</h4>
                    <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">Mandatory</span>
                  </div>
                  <p className="text-xs text-text-secondary mb-3">Compliance Training • 1h 30m</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-black/5 rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                    <span className="text-xs font-bold text-text-secondary">0%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ESS Support & Announcements */}
          <div className="flex flex-col gap-6">
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm flex flex-col items-start">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-indigo-600">support_agent</span>
                <h3 className="font-bold text-indigo-900">HR Support Assistant</h3>
              </div>
              <p className="text-sm text-indigo-800 mb-4 leading-relaxed">
                Need to update your address, check policy details, or request a document? Ask our AI assistant for instant help.
              </p>
              <div className="w-full relative">
                <input 
                  type="text" 
                  placeholder="e.g., 'I moved to a new address'" 
                  className="w-full bg-white border border-indigo-200 rounded-lg pl-4 pr-10 py-3 text-sm text-indigo-900 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 shadow-sm"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-800 p-1 cursor-pointer">
                  <span className="material-symbols-outlined text-[20px]">send</span>
                </button>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">campaign</span>
                <h3 className="font-bold text-text-primary">Company Announcements</h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="border-l-2 border-primary pl-3">
                  <h4 className="font-bold text-text-primary text-sm">Q3 Townhall Meeting</h4>
                  <p className="text-xs text-text-secondary mt-1">Join us this Friday at 10 AM EST for the quarterly update. Link in calendar.</p>
                  <span className="text-[10px] text-text-secondary mt-2 block">Posted 2 hours ago</span>
                </div>
                <div className="border-l-2 border-border pl-3">
                  <h4 className="font-bold text-text-primary text-sm">New Health Benefits Enrollment</h4>
                  <p className="text-xs text-text-secondary mt-1">Open enrollment begins next week. Review the new plans in the HR portal.</p>
                  <span className="text-[10px] text-text-secondary mt-2 block">Posted 1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
