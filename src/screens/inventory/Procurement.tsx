import React from 'react';

export default function Procurement() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Procurement & Purchasing</h2>
          <p className="text-sm text-text-secondary mt-1">AI-driven supplier selection, automated PO generation, and budget tracking.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> Create PO
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-text-primary mb-4">Active Purchase Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">PO Number</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Supplier</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Amount</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">PO-2024-089</td>
                <td className="p-4 text-sm">TechSupply Co.</td>
                <td className="p-4 text-sm font-medium">$45,000</td>
                <td className="p-4">
                  <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-[10px] font-bold border border-amber-200">Pending Approval</span>
                </td>
              </tr>
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">PO-2024-088</td>
                <td className="p-4 text-sm">Global Office Inc.</td>
                <td className="p-4 text-sm font-medium">$12,500</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold border border-blue-200">In Transit</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
