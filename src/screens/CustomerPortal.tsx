import React from 'react';

export default function CustomerPortal() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-text-primary">Welcome back, TechFlow Systems</h2>
            <p className="text-sm text-text-secondary mt-1">Manage your orders, invoices, and support tickets.</p>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span> New Order
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">Active Orders</span>
            <div className="text-3xl font-black text-text-primary mt-2">2</div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">Outstanding Balance</span>
            <div className="text-3xl font-black text-text-primary mt-2">$12,450.00</div>
            <button className="mt-3 text-xs font-bold text-primary hover:underline cursor-pointer">Pay Now</button>
          </div>
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <span className="text-sm text-text-secondary font-medium">Open Support Tickets</span>
            <div className="text-3xl font-black text-text-primary mt-2">1</div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-black/5">
            <h3 className="font-bold text-text-primary">Recent Orders</h3>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">Order ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4 font-mono text-primary cursor-pointer hover:underline">ORD-2024-892</td>
                <td className="p-4 text-text-secondary">Oct 22, 2024</td>
                <td className="p-4"><span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded">Processing</span></td>
                <td className="p-4 font-bold text-text-primary">$4,200.00</td>
              </tr>
              <tr className="border-b border-border hover:bg-black/5 transition-colors">
                <td className="p-4 font-mono text-primary cursor-pointer hover:underline">ORD-2024-845</td>
                <td className="p-4 text-text-secondary">Oct 15, 2024</td>
                <td className="p-4"><span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded">Delivered</span></td>
                <td className="p-4 font-bold text-text-primary">$8,250.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
