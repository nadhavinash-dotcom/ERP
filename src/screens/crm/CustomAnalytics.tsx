import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const forecastData = [
  { name: 'Jan', actual: 4000, forecast: 4400 },
  { name: 'Feb', actual: 3000, forecast: 3200 },
  { name: 'Mar', actual: 2000, forecast: 2400 },
  { name: 'Apr', actual: 2780, forecast: 2900 },
  { name: 'May', actual: 1890, forecast: 2100 },
  { name: 'Jun', actual: 2390, forecast: 2500 },
  { name: 'Jul', actual: 3490, forecast: 3600 },
];

const roiData = [
  { name: 'Email', ROI: 400, Spend: 2400 },
  { name: 'Social', ROI: 300, Spend: 1398 },
  { name: 'Search', ROI: 200, Spend: 9800 },
  { name: 'Events', ROI: 278, Spend: 3908 },
  { name: 'Referral', ROI: 189, Spend: 4800 },
];

export default function CustomAnalytics() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Custom Analytics</h2>
          <p className="text-sm text-text-secondary mt-1">Role-based dashboards, ROI tracking, and sales forecasting.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 flex items-center gap-2 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">download</span> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Total Pipeline Value</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">+12%</span>
          </div>
          <div className="text-3xl font-black text-text-primary">$4.2M</div>
          <div className="text-xs text-text-secondary mt-1">Predicted for Q3</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Average ROI</span>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">Marketing</span>
          </div>
          <div className="text-3xl font-black text-text-primary">324%</div>
          <div className="text-xs text-text-secondary mt-1">Across all campaigns</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-text-secondary font-medium">Win Rate</span>
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">Sales</span>
          </div>
          <div className="text-3xl font-black text-text-primary">28.5%</div>
          <div className="text-xs text-text-secondary mt-1">Up 2.1% from last month</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Forecasting Chart */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-text-primary text-lg">Sales Forecasting</h3>
            <span className="text-xs text-text-secondary bg-black/5 px-2 py-1 rounded">YTD 2024</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={forecastData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value) => [`$${value}`, '']}
                />
                <Legend iconType="circle" />
                <Area type="monotone" dataKey="actual" name="Actual Sales" stroke="#8884d8" fillOpacity={1} fill="url(#colorActual)" />
                <Area type="monotone" dataKey="forecast" name="AI Forecast" stroke="#82ca9d" fillOpacity={1} fill="url(#colorForecast)" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROI Tracking Chart */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-text-primary text-lg">Campaign ROI Tracking</h3>
            <span className="text-xs text-text-secondary bg-black/5 px-2 py-1 rounded">By Channel</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roiData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" orientation="left" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <YAxis yAxisId="right" orientation="right" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  cursor={{fill: 'transparent'}}
                />
                <Legend iconType="circle" />
                <Bar yAxisId="left" dataKey="ROI" name="ROI (%)" fill="#8884d8" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="Spend" name="Spend ($)" fill="#82ca9d" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
