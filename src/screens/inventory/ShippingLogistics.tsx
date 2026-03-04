import React from 'react';

export default function ShippingLogistics() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Shipping & Logistics</h2>
          <p className="text-sm text-text-secondary mt-1">Carrier integration, route optimization, and real-time shipment tracking.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">local_shipping</span> Track Shipment
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-text-primary mb-4">Active Shipments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Tracking #</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Carrier</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Destination</th>
                <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">TRK-99281</td>
                <td className="p-4 text-sm">FedEx</td>
                <td className="p-4 text-sm font-medium">New York, NY</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold border border-blue-200">In Transit</span>
                </td>
              </tr>
              <tr className="hover:bg-black/5 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">TRK-99282</td>
                <td className="p-4 text-sm">UPS</td>
                <td className="p-4 text-sm font-medium">San Francisco, CA</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Delivered</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
