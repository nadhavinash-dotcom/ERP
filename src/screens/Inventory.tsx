import React, { useState } from 'react';
import Procurement from './inventory/Procurement';
import OrderFulfillment from './inventory/OrderFulfillment';
import ShippingLogistics from './inventory/ShippingLogistics';
import ReturnsManagement from './inventory/ReturnsManagement';

export default function Inventory() {
  const [activeTab, setActiveTab] = useState('Stock Overview');

  const tabs = [
    { name: 'Stock Overview', icon: 'inventory_2' },
    { name: 'Procurement', icon: 'shopping_cart' },
    { name: 'Order Fulfillment', icon: 'view_list' },
    { name: 'Shipping & Logistics', icon: 'local_shipping' },
    { name: 'Returns (RMA)', icon: 'assignment_return' },
    { name: 'Locations', icon: 'warehouse' },
    { name: 'Transfers', icon: 'sync_alt' },
    { name: 'Analytics', icon: 'bar_chart' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Procurement':
        return <Procurement />;
      case 'Order Fulfillment':
        return <OrderFulfillment />;
      case 'Shipping & Logistics':
        return <ShippingLogistics />;
      case 'Returns (RMA)':
        return <ReturnsManagement />;
      case 'Stock Overview':
      default:
        return (
          <div className="flex-1 flex flex-col gap-6 mt-4">
            
            {/* AI Insights Banner */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-start gap-3 shadow-sm">
              <span className="material-symbols-outlined text-indigo-600 mt-0.5">auto_awesome</span>
              <div className="flex-1">
                <h4 className="font-bold text-indigo-900 text-sm">AI Supply Chain Optimization</h4>
                <p className="text-xs text-indigo-800 mt-1">
                  Based on CRM sales velocity and upcoming HR onboarding, AI predicts a 15% shortage in "Pro Laptops" by next month. 
                  Suggested action: Auto-generate Purchase Order for 50 units from primary supplier.
                </p>
              </div>
              <button className="px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer whitespace-nowrap">
                Create PO
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Main Stock Table */}
              <div className="lg:col-span-2 bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border flex justify-between items-center bg-black/5">
                  <h3 className="font-bold text-text-primary">Current Stock Levels</h3>
                  <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                    <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Item Name</th>
                        <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">SKU</th>
                        <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">In Stock</th>
                        <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                        <th className="p-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Cross-Module Link</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr className="hover:bg-black/5 transition-colors">
                        <td className="p-4 font-bold text-text-primary text-sm">Enterprise Server Rack</td>
                        <td className="p-4 text-xs text-text-secondary">SRV-ENT-001</td>
                        <td className="p-4 text-sm font-medium">12</td>
                        <td className="p-4">
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Optimal</span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-text-secondary flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-blue-500">view_kanban</span> 
                              CRM: 2 Reserved (Deal #089)
                            </span>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-black/5 transition-colors">
                        <td className="p-4 font-bold text-text-primary text-sm">Pro Laptop 16"</td>
                        <td className="p-4 text-xs text-text-secondary">LPT-PRO-16</td>
                        <td className="p-4 text-sm font-medium text-red-600">5</td>
                        <td className="p-4">
                          <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-[10px] font-bold border border-red-200">Low Stock</span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-text-secondary flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-purple-500">group</span> 
                              HR: 8 Needed (New Hires)
                            </span>
                            <span className="text-[10px] text-text-secondary flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-emerald-500">account_balance</span> 
                              FIN: PO Pending Approval
                            </span>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-black/5 transition-colors">
                        <td className="p-4 font-bold text-text-primary text-sm">Office Chair Ergonomic</td>
                        <td className="p-4 text-xs text-text-secondary">FUR-CHR-02</td>
                        <td className="p-4 text-sm font-medium">45</td>
                        <td className="p-4">
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200">Optimal</span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-text-secondary flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px] text-gray-500">warehouse</span> 
                              Internal Asset
                            </span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Side Panel: Connected Workflows */}
              <div className="flex flex-col gap-6">
                <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">sync</span> Connected Workflows
                  </h3>
                  
                  <div className="flex flex-col gap-4">
                    <div className="border border-border rounded-lg p-3 bg-black/5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-blue-500 text-[18px]">view_kanban</span>
                        <span className="text-xs font-bold text-text-primary">CRM Sales Orders</span>
                      </div>
                      <p className="text-[10px] text-text-secondary mb-2">3 orders pending fulfillment. Inventory automatically reserved upon Deal Closed Won.</p>
                      <button className="text-[10px] font-bold text-primary hover:underline">View Fulfillment Queue</button>
                    </div>

                    <div className="border border-border rounded-lg p-3 bg-black/5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-purple-500 text-[18px]">group</span>
                        <span className="text-xs font-bold text-text-primary">HR Asset Requests</span>
                      </div>
                      <p className="text-[10px] text-text-secondary mb-2">12 new employees onboarding next week. Asset provisioning workflow triggered.</p>
                      <button className="text-[10px] font-bold text-primary hover:underline">View Asset Requests</button>
                    </div>

                    <div className="border border-border rounded-lg p-3 bg-black/5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-emerald-500 text-[18px]">account_balance</span>
                        <span className="text-xs font-bold text-text-primary">Finance Procurement</span>
                      </div>
                      <p className="text-[10px] text-text-secondary mb-2">2 Purchase Orders pending budget approval. Auto-syncs to AP upon receipt.</p>
                      <button className="text-[10px] font-bold text-primary hover:underline">View Pending POs</button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-4">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Inventory Management</h1>
          <p className="text-text-secondary text-base font-normal">Track stock levels, manage suppliers, and optimize supply chain with AI.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b-2 border-border overflow-x-auto custom-scrollbar pb-[-2px]">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 pb-3 px-1 whitespace-nowrap transition-colors cursor-pointer border-b-2 -mb-[2px] ${
                activeTab === tab.name
                  ? 'border-primary text-primary font-bold'
                  : 'border-transparent text-text-secondary hover:text-text-primary font-medium'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              <span className="text-sm">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col mt-4">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
