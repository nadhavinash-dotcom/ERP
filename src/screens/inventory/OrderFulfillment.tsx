import React from 'react';

export default function OrderFulfillment() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Order Fulfillment</h2>
          <p className="text-sm text-text-secondary mt-1">AI-optimized picking routes, packing verification, and dispatch management.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">view_list</span> View Queue
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-text-primary mb-4">Fulfillment Queue</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Order ID</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Customer</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Items</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">ORD-5021</td>
                <td className="p-4 text-sm">Acme Corp</td>
                <td className="p-4 text-sm font-medium">14</td>
                <td className="p-4">
                  <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-[10px] font-bold border border-amber-200">Picking</span>
                </td>
              </tr>
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">ORD-5022</td>
                <td className="p-4 text-sm">TechFlow Inc</td>
                <td className="p-4 text-sm font-medium">5</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold border border-blue-200">Packing</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
