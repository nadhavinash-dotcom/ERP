import React from 'react';

export default function FieldForceAutomation() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Field Force Automation</h2>
          <p className="text-sm text-text-secondary mt-1">Agent geo-location, route planning, and mobile check-ins.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">map</span> View Live Map
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Active Agents</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Live</span>
          </div>
          <div className="text-3xl font-black text-text-primary">42</div>
          <div className="text-xs text-text-secondary mt-1">Currently in field</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Check-ins Today</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">Verified</span>
          </div>
          <div className="text-3xl font-black text-text-primary">156</div>
          <div className="text-xs text-text-secondary mt-1">Geo-fenced check-ins</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Routes Optimized</span>
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">AI Planned</span>
          </div>
          <div className="text-3xl font-black text-text-primary">38</div>
          <div className="text-xs text-text-secondary mt-1">Saving 12% travel time</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Missed Stops</span>
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">Alerts</span>
          </div>
          <div className="text-3xl font-black text-red-600">3</div>
          <div className="text-xs text-text-secondary mt-1">Requires attention</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-border flex justify-between items-center bg-black/5">
            <h3 className="text-text-primary font-bold">Live Agent Tracking</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-xs font-bold text-text-secondary">
                <span className="size-2 rounded-full bg-green-500"></span> Active
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-text-secondary">
                <span className="size-2 rounded-full bg-amber-500"></span> Delayed
              </span>
            </div>
          </div>
          <div className="flex-1 bg-black/5 min-h-[400px] flex items-center justify-center relative">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/map/800/600')] bg-cover bg-center"></div>
            <div className="relative z-10 text-center">
              <span className="material-symbols-outlined text-4xl text-text-secondary mb-2">map</span>
              <p className="text-text-secondary font-medium">Interactive Map View</p>
              <p className="text-xs text-text-secondary">Showing 42 active agents</p>
            </div>
            
            {/* Mock Map Pins */}
            <div className="absolute top-1/4 left-1/3 size-4 bg-green-500 rounded-full border-2 border-white shadow-md animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 size-4 bg-green-500 rounded-full border-2 border-white shadow-md animate-pulse"></div>
            <div className="absolute top-2/3 left-1/4 size-4 bg-amber-500 rounded-full border-2 border-white shadow-md"></div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-border bg-black/5">
            <h3 className="text-text-primary font-bold">Recent Check-ins</h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
            <div className="flex flex-col divide-y divide-border">
              <div className="p-4 hover:bg-black/5 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-text-primary text-sm">Mike Ross</span>
                  <span className="text-xs text-text-secondary">10 mins ago</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">Checked in at <span className="font-bold text-text-primary">TechFlow HQ</span></p>
                <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">verified</span> Geo-verified (12m accuracy)
                </div>
              </div>
              <div className="p-4 hover:bg-black/5 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-text-primary text-sm">Sarah Jenkins</span>
                  <span className="text-xs text-text-secondary">45 mins ago</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">Checked in at <span className="font-bold text-text-primary">Acme Corp</span></p>
                <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">verified</span> Geo-verified (8m accuracy)
                </div>
              </div>
              <div className="p-4 hover:bg-black/5 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-text-primary text-sm">David Chen</span>
                  <span className="text-xs text-red-600 font-bold">Missed Stop</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">Failed to check in at <span className="font-bold text-text-primary">Global Ind.</span></p>
                <div className="flex items-center gap-1 text-red-600 text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Route deviation detected
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
