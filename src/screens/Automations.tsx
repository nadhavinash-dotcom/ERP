import React, { useState } from 'react';

export default function Automations() {
  const [activeTab, setActiveTab] = useState('Workflows');

  const tabs = [
    { name: 'Workflows', icon: 'account_tree' },
    { name: 'AI Agents', icon: 'smart_toy' },
    { name: 'Integrations', icon: 'extension' },
    { name: 'Logs', icon: 'history' },
  ];

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-4">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Automations & AI</h1>
          <p className="text-text-secondary text-base font-normal">Manage automated workflows and AI agent configurations.</p>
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
        <div className="flex-1 flex flex-col gap-6 mt-4">
          {/* Placeholder for actual content */}
          <div className="bg-surface border border-border rounded-xl p-8 flex flex-col items-center justify-center text-center min-h-[400px] shadow-sm">
            <span className="material-symbols-outlined text-6xl text-text-secondary mb-4 opacity-50">
              {tabs.find(t => t.name === activeTab)?.icon}
            </span>
            <h2 className="text-text-primary text-xl font-bold mb-2">{activeTab}</h2>
            <p className="text-text-secondary max-w-md">
              This module is currently under development. Configure and monitor your {activeTab.toLowerCase()} here soon.
            </p>
            <button className="mt-6 flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Create New
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
