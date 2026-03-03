import React from 'react';

export default function PartnerPortals() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Applicant & Partner Portals</h2>
          <p className="text-sm text-text-secondary mt-1">Self-service portals for external users to upload documents or check statuses.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">add</span> Invite Partner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Active Portals</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Live</span>
          </div>
          <div className="text-3xl font-black text-text-primary">124</div>
          <div className="text-xs text-text-secondary mt-1">Partners & Applicants</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Documents Uploaded</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">This Week</span>
          </div>
          <div className="text-3xl font-black text-text-primary">856</div>
          <div className="text-xs text-text-secondary mt-1">AI verified: 98%</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Pending Approvals</span>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">Action Req.</span>
          </div>
          <div className="text-3xl font-black text-amber-600">12</div>
          <div className="text-xs text-text-secondary mt-1">Requires manual review</div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border flex justify-between items-center bg-black/5">
          <h3 className="text-text-primary font-bold">Recent Portal Activity</h3>
          <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">User / Partner</th>
                <th className="p-4 font-medium">Action</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Time</th>
                <th className="p-4 font-medium">AI Verification</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-text-primary">Global Tech Solutions</div>
                  <div className="text-xs text-text-secondary">Partner Portal</div>
                </td>
                <td className="p-4 text-text-primary font-medium">Uploaded NDA Document</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-green-100 text-green-700 text-xs font-bold border border-green-200">
                    Verified
                  </span>
                </td>
                <td className="p-4 text-text-secondary">10 mins ago</td>
                <td className="p-4 text-xs text-text-secondary">
                  <span className="text-green-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">check_circle</span> Signature match</span>
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-text-primary">John Smith</div>
                  <div className="text-xs text-text-secondary">Applicant Portal</div>
                </td>
                <td className="p-4 text-text-primary font-medium">Checked Application Status</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200">
                    Viewed
                  </span>
                </td>
                <td className="p-4 text-text-secondary">1 hour ago</td>
                <td className="p-4 text-xs text-text-secondary">
                  <span className="text-text-secondary font-bold">-</span>
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-text-primary">Acme Corp</div>
                  <div className="text-xs text-text-secondary">Partner Portal</div>
                </td>
                <td className="p-4 text-text-primary font-medium">Uploaded Tax Certificate</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-100 text-amber-700 text-xs font-bold border border-amber-200">
                    Pending Review
                  </span>
                </td>
                <td className="p-4 text-text-secondary">2 hours ago</td>
                <td className="p-4 text-xs text-text-secondary">
                  <span className="text-amber-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">warning</span> Blurry image detected</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
