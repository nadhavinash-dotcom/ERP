import React from 'react';

export default function SystemGovernance() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">System & Governance Data</h2>
          <p className="text-sm text-text-secondary mt-1">Silent Auditor monitoring logins, IPs, and field-level edits.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">security</span> Security Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Silent Auditor Logs */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">policy</span>
                <h3 className="font-bold text-text-primary">Silent Auditor Logs</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> Continuous Monitoring Active
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI continuously monitors User Login Timestamps, IP Addresses, and cross-references Field-level Edit Logs with Role IDs.
            </p>
            
            <div className="flex flex-col gap-4">
              {/* Anomaly Detected */}
              <div className="border border-red-200 rounded-lg p-4 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">Unauthorized Data Manipulation</span>
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">Critical Anomaly</span>
                  </div>
                  <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">warning</span> Just Now
                  </span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">User: Mark Thompson (Sales Rep)</h4>
                <p className="text-xs text-text-secondary italic mb-3">"Attempted to edit 'Discount Margin' field on Deal #DEAL-089 beyond authorized 10% limit (tried 25%)."</p>
                
                <div className="bg-white border border-red-200 rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-red-800">
                    <span className="material-symbols-outlined text-[16px]">lock</span>
                    AI Action: <span className="font-bold">Edit Blocked & Account Temporarily Locked</span>
                  </div>
                  <button className="text-xs font-bold text-red-600 hover:underline">Review Audit Log</button>
                </div>
              </div>

              {/* Suspicious Login */}
              <div className="border border-amber-200 rounded-lg p-4 bg-amber-50 hover:bg-amber-100 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">Suspicious Login Location</span>
                    <span className="bg-amber-100 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded">High Risk</span>
                  </div>
                  <span className="text-xs font-bold text-amber-700 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> 2h ago
                  </span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">User: Sarah Jenkins (Global Admin)</h4>
                <p className="text-xs text-text-secondary italic mb-3">"Login detected from IP 192.168.1.105 (Location: Unknown). Typical location: New York, US."</p>
                
                <div className="bg-white border border-amber-200 rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-amber-800">
                    <span className="material-symbols-outlined text-[16px]">verified_user</span>
                    AI Action: <span className="font-bold">MFA Challenge Triggered</span>
                  </div>
                  <button className="text-xs font-bold text-amber-700 hover:underline">View Details</button>
                </div>
              </div>

              {/* Normal Activity */}
              <div className="border border-border rounded-lg p-4 bg-surface hover:bg-black/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-sm">Routine Field Edit</span>
                    <span className="bg-green-100 text-green-700 border border-green-200 text-[10px] font-bold px-2 py-0.5 rounded">Normal</span>
                  </div>
                  <span className="text-xs font-bold text-text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> 4h ago
                  </span>
                </div>
                <h4 className="font-bold text-text-primary text-base mb-1">User: David Smith (Sales Manager)</h4>
                <p className="text-xs text-text-secondary italic mb-3">"Updated 'Expected Close Date' on Deal #DEAL-045. Role ID authorizes this action."</p>
                
                <div className="bg-black/5 border border-border rounded-lg p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-green-600">check_circle</span>
                    AI Action: <span className="font-bold text-green-600">Edit Allowed & Logged</span>
                  </div>
                  <button className="text-xs font-bold text-primary hover:underline">View Log</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Security Overview */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">shield</span>
              <h3 className="font-bold text-text-primary">Security Overview</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="border border-border rounded-lg p-4 text-center bg-red-50">
                <span className="text-xs text-red-800 uppercase font-bold block mb-1">Locked Accounts</span>
                <span className="text-3xl font-black text-red-700">1</span>
              </div>
              <div className="border border-border rounded-lg p-4 text-center bg-amber-50">
                <span className="text-xs text-amber-800 uppercase font-bold block mb-1">Active Alerts</span>
                <span className="text-3xl font-black text-amber-700">3</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-text-primary text-sm border-b border-border pb-2">Recent AI Security Actions</h4>
              
              <div className="border border-border rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-text-primary">IP Address Blocked</span>
                  <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded border border-red-200">Critical</span>
                </div>
                <p className="text-xs text-text-secondary italic mb-2">"Multiple failed login attempts detected from IP 45.33.22.11."</p>
              </div>

              <div className="border border-border rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-text-primary">Role ID Cross-Reference</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded border border-green-200">Routine</span>
                </div>
                <p className="text-xs text-text-secondary italic mb-2">"Verified 1,245 field edits against Role IDs in the last 24 hours. 1 anomaly flagged."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
