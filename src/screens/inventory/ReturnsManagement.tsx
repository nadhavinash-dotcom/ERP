import React from 'react';

export default function ReturnsManagement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Returns Management (RMA)</h2>
          <p className="text-sm text-text-secondary mt-1">Automated return authorizations, quality inspection, and refund processing.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">assignment_return</span> Process Return
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-text-primary mb-4">Active Returns</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">RMA Number</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Customer</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Reason</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">RMA-1029</td>
                <td className="p-4 text-sm">TechFlow Inc</td>
                <td className="p-4 text-sm font-medium">Defective Item</td>
                <td className="p-4">
                  <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-[10px] font-bold border border-amber-200">Pending Inspection</span>
                </td>
              </tr>
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">RMA-1030</td>
                <td className="p-4 text-sm">Acme Corp</td>
                <td className="p-4 text-sm font-medium">Wrong Item Shipped</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold border border-blue-200">Refund Processing</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
