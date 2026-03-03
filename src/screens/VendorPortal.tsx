import React from 'react';

export default function VendorPortal() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-text-primary">Vendor Portal: Global Logistics</h2>
            <p className="text-sm text-text-secondary mt-1">Manage purchase orders, submit invoices, and track payments.</p>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">upload_file</span> Submit Invoice
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">POs to Fulfill</span>
            <div className="text-3xl font-black text-text-primary mt-2">4</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">Pending Payments</span>
            <div className="text-3xl font-black text-text-primary mt-2">$34,200.00</div>
            <div className="text-xs text-text-secondary mt-1">Next payout: Oct 31</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">Vendor Rating</span>
            <div className="text-3xl font-black text-green-600 mt-2">4.9/5.0</div>
            <div className="text-xs text-text-secondary mt-1">Top Tier Supplier</div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-black/5">
            <h3 className="font-bold text-text-primary">Active Purchase Orders</h3>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">PO Number</th>
                <th className="p-4 font-medium">Issue Date</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4 font-mono text-primary cursor-pointer hover:underline">PO-2024-1102</td>
                <td className="p-4 text-text-secondary">Oct 24, 2024</td>
                <td className="p-4"><span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">Awaiting Acknowledgment</span></td>
                <td className="p-4 font-bold text-text-primary">$12,500.00</td>
                <td className="p-4"><button className="text-primary font-bold hover:underline cursor-pointer">Acknowledge</button></td>
              </tr>
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4 font-mono text-primary cursor-pointer hover:underline">PO-2024-1085</td>
                <td className="p-4 text-text-secondary">Oct 20, 2024</td>
                <td className="p-4"><span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded">In Transit</span></td>
                <td className="p-4 font-bold text-text-primary">$21,700.00</td>
                <td className="p-4"><button className="text-primary font-bold hover:underline cursor-pointer">Update Tracking</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
