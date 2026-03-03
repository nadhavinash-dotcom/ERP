import React from 'react';

export default function TimeAndAttendance() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Time & Attendance</h2>
          <p className="text-sm text-text-secondary mt-1">Manage shift scheduling, time tracking, and overtime alerts.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border bg-surface rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">calendar_month</span> View Roster
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> New Shift
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Currently Clocked In</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">On Track</span>
          </div>
          <div className="text-3xl font-black text-text-primary">142</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Missed Punches</span>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">3 Needs Review</span>
          </div>
          <div className="text-3xl font-black text-text-primary">12</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Overtime Risk</span>
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">High Alert</span>
          </div>
          <div className="text-3xl font-black text-text-primary">5</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Predictive Rostering */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-indigo-600">psychology</span>
              <h3 className="font-bold text-indigo-900 text-lg">Predictive Rostering Insights</h3>
            </div>
            <p className="text-sm text-indigo-800 mb-6">
              AI forecasts absenteeism based on historical trends (e.g., upcoming long weekend) and auto-suggests shift replacements to ensure adequate coverage.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="bg-white border border-indigo-200 rounded-lg p-4 shadow-sm flex items-start gap-4">
                <div className="bg-amber-100 text-amber-600 p-2 rounded-lg shrink-0">
                  <span className="material-symbols-outlined">trending_down</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-text-primary text-sm">High Absenteeism Risk: Friday (Nov 3)</h4>
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">75% Probability</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1 mb-3">
                    Historical data indicates a 30% drop in attendance on Fridays preceding a holiday week. Current roster is understaffed by 3 roles.
                  </p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-200 transition-colors cursor-pointer">
                      View AI Suggestions
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                      Ignore
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-indigo-200 rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-text-primary text-sm mb-3">AI Suggested Replacements (Friday)</h4>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between p-2 hover:bg-black/5 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold">JD</div>
                      <div>
                        <p className="text-sm font-bold text-text-primary">John Doe</p>
                        <p className="text-[10px] text-text-secondary">Available • No Overtime Risk</p>
                      </div>
                    </div>
                    <button className="text-primary text-xs font-bold hover:underline cursor-pointer">Assign Shift</button>
                  </div>
                  <div className="flex items-center justify-between p-2 hover:bg-black/5 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold">AS</div>
                      <div>
                        <p className="text-sm font-bold text-text-primary">Alice Smith</p>
                        <p className="text-[10px] text-text-secondary">Available • Prefers Morning Shifts</p>
                      </div>
                    </div>
                    <button className="text-primary text-xs font-bold hover:underline cursor-pointer">Assign Shift</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shift Scheduling */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <h3 className="font-bold text-text-primary">AI Shift Scheduling</h3>
              </div>
              <button className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded border border-indigo-200 flex items-center gap-1 hover:bg-indigo-200 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> Generate Roster
              </button>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI builds weekly rosters optimized for expected foot traffic, employee skills, and labor laws.
            </p>
            
            <div className="border border-border rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-black/5 border-b border-border text-xs font-bold text-text-secondary uppercase tracking-wider">
                    <th className="p-3">Employee</th>
                    <th className="p-3">Mon</th>
                    <th className="p-3">Tue</th>
                    <th className="p-3">Wed</th>
                    <th className="p-3">Thu</th>
                    <th className="p-3">Fri</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-border hover:bg-black/5 transition-colors">
                    <td className="p-3 font-bold text-text-primary">Sarah Jenkins</td>
                    <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">9AM-5PM</span></td>
                    <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">9AM-5PM</span></td>
                    <td className="p-3"><span className="bg-black/5 text-text-secondary px-2 py-1 rounded text-xs font-bold">OFF</span></td>
                    <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">9AM-5PM</span></td>
                    <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">9AM-5PM</span></td>
                  </tr>
                  <tr className="border-b border-border hover:bg-black/5 transition-colors">
                    <td className="p-3 font-bold text-text-primary">Mark Thompson</td>
                    <td className="p-3"><span className="bg-black/5 text-text-secondary px-2 py-1 rounded text-xs font-bold">OFF</span></td>
                    <td className="p-3"><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">1PM-9PM</span></td>
                    <td className="p-3"><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">1PM-9PM</span></td>
                    <td className="p-3"><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">1PM-9PM</span></td>
                    <td className="p-3"><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">1PM-9PM</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Time Tracking & Approvals */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <h3 className="font-bold text-text-primary">Time Tracking Exceptions</h3>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-lg p-4 flex items-center justify-between bg-amber-50">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-100 text-amber-600 p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">warning</span></div>
                  <div>
                    <h4 className="font-bold text-amber-900 text-sm">Missed Punch: Alex Rivera</h4>
                    <p className="text-xs text-amber-800 mt-0.5">AI auto-corrected clock-out to 5:00 PM based on typical patterns. Needs 1-click approval.</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-white border border-amber-200 text-amber-700 rounded text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer">Reject</button>
                  <button className="px-3 py-1.5 bg-amber-600 text-white rounded text-xs font-bold hover:bg-amber-700 transition-colors cursor-pointer">Approve</button>
                </div>
              </div>
              
              <div className="border border-border rounded-lg p-4 flex items-center justify-between hover:bg-black/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="bg-black/5 text-text-secondary p-2 rounded-lg"><span className="material-symbols-outlined text-[18px]">schedule</span></div>
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">Late Clock-In: Jessica Lee</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Clocked in at 9:15 AM (Shift started at 9:00 AM).</p>
                  </div>
                </div>
                <button className="text-text-secondary hover:text-primary transition-colors cursor-pointer text-sm font-bold">Review</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Overtime Alerts */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-red-600">timer</span>
              <h3 className="font-bold text-red-900">Overtime Alerts</h3>
            </div>
            <p className="text-sm text-red-800 mb-4 leading-relaxed">
              AI alerts managers before an employee hits overtime limits to prevent budget bleed.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="bg-white border border-red-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-text-primary text-sm">David Smith</span>
                  <span className="text-xs font-bold text-red-600">38.5 / 40 hrs</span>
                </div>
                <div className="w-full bg-black/5 rounded-full h-1.5 mb-2">
                  <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '96%' }}></div>
                </div>
                <p className="text-[10px] text-text-secondary">Approaching limit. Consider adjusting Friday shift.</p>
              </div>
              
              <div className="bg-white border border-red-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-text-primary text-sm">Elena Rodriguez</span>
                  <span className="text-xs font-bold text-amber-600">36 / 40 hrs</span>
                </div>
                <div className="w-full bg-black/5 rounded-full h-1.5 mb-2">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '90%' }}></div>
                </div>
                <p className="text-[10px] text-text-secondary">Monitor hours for the rest of the week.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
