import React from 'react';

export default function LeadManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Lead Management</h2>
          <p className="text-sm text-text-secondary mt-1">Automated capture, deduplication, and smart routing from all sources.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">add</span> Add Lead
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Total Leads Captured</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">+14%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">1,245</div>
          <div className="text-xs text-text-secondary mt-1">This month</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Duplicates Merged</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">Automated</span>
          </div>
          <div className="text-3xl font-black text-text-primary">84</div>
          <div className="text-xs text-text-secondary mt-1">AI Deduplication active</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Smart Routed</span>
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">Real-time</span>
          </div>
          <div className="text-3xl font-black text-text-primary">1,161</div>
          <div className="text-xs text-text-secondary mt-1">Assigned to best reps</div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border flex justify-between items-center bg-black/5">
          <h3 className="text-text-primary font-bold">Recent Leads</h3>
          <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">Lead Name</th>
                <th className="p-4 font-medium">Source</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Routed To</th>
                <th className="p-4 font-medium">AI Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-text-primary">John Doe</div>
                  <div className="text-xs text-text-secondary">Acme Corp</div>
                </td>
                <td className="p-4 text-text-secondary">Website Form</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200">
                    New
                  </span>
                </td>
                <td className="p-4 text-text-primary font-medium">Sarah Jenkins</td>
                <td className="p-4 text-xs text-text-secondary">
                  <span className="text-purple-600 font-bold">Routed based on territory</span>
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-text-primary">Jane Smith</div>
                  <div className="text-xs text-text-secondary">TechFlow</div>
                </td>
                <td className="p-4 text-text-secondary">LinkedIn Ad</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-100 text-amber-700 text-xs font-bold border border-amber-200">
                    Duplicate Merged
                  </span>
                </td>
                <td className="p-4 text-text-primary font-medium">Mike Ross</td>
                <td className="p-4 text-xs text-text-secondary">
                  <span className="text-blue-600 font-bold">Merged with existing contact</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
